"""The Adaptive Growth Light custom integration for Home Assistant."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED, Platform
from homeassistant.core import Event, HomeAssistant

from .const import DOMAIN, FRONTEND_DIR, FRONTEND_URL
from .coordinator import AdaptiveGrowthLightCoordinator

_LOGGER = logging.getLogger(__name__)

PLATFORMS: list[Platform] = [
    Platform.SWITCH,
    Platform.SENSOR,
    Platform.NUMBER,
    Platform.SELECT,
    Platform.TIME,
]


try:
    from homeassistant.components.http import StaticPathConfig
except ImportError:
    StaticPathConfig = None


async def _async_get_version(hass: HomeAssistant) -> str:
    """Resolve integration version asynchronously for cache-busting and device info."""
    try:
        from homeassistant.loader import async_get_integration

        integration = await async_get_integration(hass, DOMAIN)
        if integration and integration.version:
            return str(integration.version)
    except Exception:  # pylint: disable=broad-except
        pass
    return "1.1.7"


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Register frontend static path and automatically register the Lovelace card."""
    state = hass.data.get(f"{DOMAIN}_frontend_registered")
    if not isinstance(state, dict):
        state = {
            "static": False,
            "extra_js": False,
            "lovelace": False,
            "startup_listener": False,
        }
        hass.data[f"{DOMAIN}_frontend_registered"] = state

    version = await _async_get_version(hass)
    versioned_url = f"{FRONTEND_URL}?v={version}"

    # 1. Serve the JS bundle over HTTP with cache headers enabled (safe because URL is versioned)
    if not state["static"]:
        card_path = Path(__file__).parent / FRONTEND_DIR / "adaptive-growth-light-card.js"
        if hasattr(hass, "http") and hass.http and card_path.exists():
            if hasattr(hass.http, "async_register_static_paths") and StaticPathConfig:
                await hass.http.async_register_static_paths(
                    [
                        StaticPathConfig(
                            url_path=FRONTEND_URL,
                            path=str(card_path),
                            cache_headers=True,
                        )
                    ]
                )
                state["static"] = True
            elif hasattr(hass.http, "register_static_path"):
                hass.http.register_static_path(
                    FRONTEND_URL,
                    str(card_path),
                    cache_headers=True,
                )
                state["static"] = True
            if state["static"]:
                _LOGGER.debug(
                    "Registered static path for Adaptive Growth Light Card: %s",
                    FRONTEND_URL,
                )

    # 2. Preload the versioned module via HA frontend extra JS URL (loads immediately on page open)
    if not state["extra_js"] and "frontend" in hass.config.components:
        from homeassistant.components.frontend import add_extra_js_url

        add_extra_js_url(hass, versioned_url)
        state["extra_js"] = True
        _LOGGER.debug("Auto-registered Lovelace card module URL: %s", versioned_url)

    # 3. Register/update the exact same versioned URL in Lovelace storage resources
    if not state["lovelace"]:
        try:
            lovelace_data = hass.data.get("lovelace")
            res_col = None
            if lovelace_data is not None:
                if hasattr(lovelace_data, "resources"):
                    res_col = lovelace_data.resources
                elif isinstance(lovelace_data, dict):
                    res_col = lovelace_data.get("resources")

            if (
                res_col is not None
                and hasattr(res_col, "async_items")
                and hasattr(res_col, "async_create_item")
            ):
                if not getattr(res_col, "loaded", True):
                    await res_col.async_load()

                matching_items = [
                    item
                    for item in res_col.async_items()
                    if isinstance(item.get("url"), str)
                    and item["url"].startswith(FRONTEND_URL)
                ]

                if not matching_items:
                    await res_col.async_create_item(
                        {
                            "res_type": "module",
                            "url": versioned_url,
                        }
                    )
                    _LOGGER.info(
                        "Auto-registered %s in Lovelace dashboard resources",
                        versioned_url,
                    )
                else:
                    primary = matching_items[0]
                    if (
                        primary.get("url") != versioned_url
                        and primary.get("id")
                        and hasattr(res_col, "async_update_item")
                    ):
                        await res_col.async_update_item(
                            primary["id"],
                            {"res_type": "module", "url": versioned_url},
                        )
                        _LOGGER.info(
                            "Updated Lovelace resource URL to %s", versioned_url
                        )

                    # Clean up any duplicate entries pointing to our card
                    for dup in matching_items[1:]:
                        if dup.get("id") and hasattr(res_col, "async_delete_item"):
                            await res_col.async_delete_item(dup["id"])
                            _LOGGER.debug(
                                "Removed duplicate Lovelace resource: %s",
                                dup.get("url"),
                            )

                state["lovelace"] = True
        except Exception as err:  # pylint: disable=broad-except
            _LOGGER.debug("Could not auto-add to Lovelace storage collection: %s", err)

    # 4. If frontend or lovelace was not ready yet at startup, retry once HA finishes starting
    if (
        not (state["static"] and state["extra_js"] and state["lovelace"])
        and not state["startup_listener"]
        and not hass.is_running
    ):
        state["startup_listener"] = True

        async def _on_ha_started(_event: Event) -> None:
            await async_register_frontend(hass)

        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _on_ha_started)


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Set up the integration and register frontend Lovelace card."""
    await async_register_frontend(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Adaptive Growth Light from a config entry."""
    await async_register_frontend(hass)
    hass.data.setdefault(DOMAIN, {})

    sw_version = await _async_get_version(hass)
    config_data = {**entry.data, **entry.options}

    coordinator = AdaptiveGrowthLightCoordinator(
        hass, entry.entry_id, config_data, sw_version=sw_version
    )
    await coordinator.async_setup()

    hass.data[DOMAIN][entry.entry_id] = coordinator

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

    entry.async_on_unload(entry.add_update_listener(async_reload_entry))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload an Adaptive Growth Light config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        coordinator: AdaptiveGrowthLightCoordinator = hass.data[DOMAIN].pop(entry.entry_id)
        coordinator.async_unload()

    return unload_ok


async def async_reload_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload config entry after options change."""
    await hass.config_entries.async_reload(entry.entry_id)
