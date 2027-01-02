---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 791c8d2efba72a8f5b178e2485174d8279680992fc232d5c8bfca489d19c8b8f
title: Deploy Commerce Client Overrides
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/agentforce-commerce-client/deploy-commerce-client-overrides.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/deploy-commerce-client-overrides.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eab345b0a3427c6504e7e1f7403f859e9dd54992d95120375f205d376061d9c
products:
  - B2C Commerce
---
# Deploy Commerce Client Overrides

You can deploy overrides by using a hosted script or an inline map. The supported method depends on your storefront type.

- Hosted script (recommended): Host an override script that defines your custom elements and assigns their mappings to `window.CimulateOverrides`. Then configure your storefront to load the script.
- Inline map: With an inline map, you specify an object mapping that replaces properties with custom element tag names. An inline map passes your overrides directly to the widget, so you don't need to host a separate script. Register each custom element first, then reference its tag name in the map.


| Storefront      | Hosted Script                                        | Inline Map                                  |
| --------------- | ---------------------------------------------------- | ------------------------------------------- |
| SFRA            | `cc_overridesUrl` in the `cc_config` site preference | N/A                                         |
| PWA Kit         | `cc_overridesUrl` in `COMMERCE_AGENT_SETTINGS`       | `cc_overrides` in `COMMERCE_AGENT_SETTINGS` |
| Storefront Next |                                                      |                                             |


When more than one override source is present, the widget resolves them in this order:


| Storefront                                 | First                          | Second                                               | Third                                                    |
| ------------------------------------------ | ------------------------------ | ---------------------------------------------------- | -------------------------------------------------------- |
| SFRA                                       | `overridesUrl` (hosted script) |                                                      | N/A                                                      |
| PWA Kit                                    | `cc_overrides` (inline map)    | `cc_overridesUrl` is dropped, with a console warning | N/A                                                      |
| Storefront Next                            |                                |                                                      | N/A                                                      |
| Custom application `injectMessagingWidget` | N/A                            | `Overrides` (inline map)                             | `window.CimulateOverrides` (Set before the Built-in UI). |


**note:** If one of these methods aren't present or fails, then the widget keeps its built-in UI.

If a hosted script is from an allowed origin, don't edit a content security policy. The PWA Kit template allows scripts from the configured location.

Confirm these directives permit the widget:


| **Directive** | **Value**                                                    |
| ------------- | ------------------------------------------------------------ |
| `script-src`  | `https://*.cimulate.ai` (plus your `cc_overridesUrl` origin) |
| `connect-src` | `https://*.cimulate.ai`                                      |
|`style-src`    | `https://*.ciumlate.ai`                                      |




## Deploy Overrides to SFRA Using a Hosted Script

The plugin_commerce_client cartridge loads overrides from a static script inside the cartridge.

1. Add the script to the cartridge at `cartridge/static/default/jscript/cimulate/overrides.js`.
2. Define your custom elements, and assign `window.CimulateOverrides`.

Because `window.CimulateOverrides` is a plain object, multiple files can point to it. Merge rather than replace so the files coexist, and make sure each runs synchronously at the top level before the widget's first render.

1. Upload the cartridge by entering `npm run uploadCartridge`. See [Install the Agentforce Commerce Client on SFRA](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/install-on-sfra.md).
2. Set the `cc_overridesUrl` property in the `cc_config` site preference to the relative path.
  ```json
   {
     "cc_overridesUrl": "/jscript/cimulate/overrides.js"
   }
  ```

A relative path avoids a cross-origin request, and the cartridge derives the `script-src` CSP entry from the preference automatically. For the full cartridge install, `dw.json`, and site-path steps, see [Install the Agentforce Commerce Client on SFRA](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/install-on-sfra.md).

## Deploy Overrides for PWA Kit Using an Inline Map

The retail-react-app template accepts overrides through `COMMERCE_AGENT_SETTINGS` as an inline `cc_overrides` map.

1. Create the custom element for each slot you want to override, and register it with a guarded `define`.
2. Call the registration from the browser entry point.
3. Pass the map, where each key is a component name and each value is the tag name of its custom element.

**note:** Don't configure both `cc_overrides` and `cc_overridesUrl`. When both are present, the PWA Kit template uses `cc_overrides` and ignores the URL.

1. Create the custom element as a class that extends `OverrideElement` from `@cimulate/copilot-widget/messaging`, escaping every agent-supplied value.
  ```js
   // app/components/shopper-agent/overrides/product-tile-element.js
   import { OverrideElement } from "@cimulate/copilot-widget/messaging";

   class ProductTileElement extends OverrideElement {
     render() {
       const { payload, api } = this.props || {};
       // Build your DOM here. Escape every agent-supplied value.
     }
   }

   export function registerProductTile() {
     if (!customElements.get("cx-product-tile")) {
       customElements.define("cx-product-tile", ProductTileElement);
     }
   }
  ```
2. Register the element from the browser entry point (`app/main.jsx`), because `customElements` isn't available during server-side rendering.
  ```js
   // app/main.jsx
   import { registerProductTile } from "./components/shopper-agent/overrides/product-tile-element";

   registerProductTile();
  ```
3. Map the override property to the element's tag name in `cc_overrides`:
  ```json
   {
     "provider": "commerce-client",
     "cc_overrides": {
       "ProductTile": "cx-product-tile"
     }
   }
  ```



## Deploy Overrides for PWA Kit Using a Hosted Script

Set `cc_overridesUrl` to an HTTPS script that defines your elements and assigns `window.CimulateOverrides`. The script must define the custom elements and assign their override mappings to `window.CimulateOverrides`.

Example:

```json
{
  "enabled": "true",
  "provider": "commerce-client",
  "cc_cdnVersion": "1.46.0",
  "cc_overridesUrl": "https://cdn.example.com/commerce-client/overrides.js"
}
```

**note:** Set `cc_cdnVersion` to a Commerce Client version that supports the components that you override.

## Deploy Overrides for Storefront Next

TBD
-->

## Use an Inline Map When You Call injectMessagingWidget

After your application registers the custom elements, pass the override map to `injectMessagingWidget`.

```js
injectMessagingWidget({
  elementId: "messaging-widget",
  messagingConfig: {
    scrt2Url: "https://your-org.my.salesforce-scrt.com",
    orgId: "00Dxx0000000000",
    esDeveloperName: "Your_Messaging_Channel",
  },
  overrides: {
    ProductTile: "product-card",
    recentOrders: "cx-recent-orders",
  },
});
```

