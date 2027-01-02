---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f740e1d3b53b373c8fd72bc40238ef545b71b89c9e7d52dff91feb416c6ae7f6
title: Use Third-Party JavaScript in an LWC Offline-Enabled Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-javascript.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-javascript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a7fb8372ac18b72658c3251270c12abcade3c49bc39591d3c0d3b19e47ef2e5
products:
  - Mobile App
---

# Use Third-Party JavaScript in an LWC Offline-Enabled Component

Use static resources to provide access to third-party JavaScript libraries in your Lightning web components. To enable JavaScript libraries in static resources to be used while offline, follow these guidelines.

Loading JavaScript libraries stored in a static resource is straightforward, and fully documented. We present only a simple example here. See [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.js_third_party_library) the _Lightning Web Component Developer Guide_ for complete details.

**important:** LWC Offline doesn’t support archive static resources at this time. This limitation poses a challenge for libraries that consist of many separate JavaScript files. While you can create a separate static resource for each file and load them individually, that’s tedious. Look for a merged, concatenated, or minimized version of your JavaScript library; transformed versions of libraries are often provided by the developer for performance and ease of deployment.

The critical elements of an offline-ready implementation are:

- Access the URL of the resource by importing it using the `@salesforce/resourceUrl` module.
- Load the library using the `loadScript()` function of the `platformResourceLoader` module, and then;
- Call your library’s entry point, initialization or factory function, or otherwise start using the library in a `then()` block chained from your `loadScript()` call.

**important:** While there are other methods for loading JavaScript libraries in an LWC, the preceding elements are required for **offline** access to function. Static resources aren’t primed in advance; users must load (view) a component using the static resource before going offline. This behavior will change in a future release.

## Example

```javascript
// javascriptFromStaticResource.js
import { LightningElement } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import myLib from '@salesforce/resourceUrl/myLib';

export default class JavascriptFromStaticResource extends LightningElement {
    loadScript(this, myLib)
    .then(() => {
        let result = myLib.myFunction(2,2);
    });
}
```

If you must load multiple separate JavaScript files, wrap them in a Promise, and call the initialization function after all of your calls to `loadScript()` have resolved. For example:

```javascript
Promise.all([
  loadScript(this, resourceName1),
  loadScript(this, resourceName2),
  loadScript(this, resourceName3),
]).then(() => {
  // Start using the library here
});
```

**See Also**

- [_Salesforce Help:_ Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources.htm&type=5)
- [_Lightning Web Components Developer Guide:_ Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.js_third_party_library)
- [_Lightning Web Components Developer Guide:_ `@salesforce/resourceUrl`in `@salesforce` Modules](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_salesforce_modules)
- [_Lightning Web Components Developer Guide:_ Platform Resource Loader](https://developer.salesforce.com/docs/component-library/bundle/lightning-platform-resource-loader/documentation)
