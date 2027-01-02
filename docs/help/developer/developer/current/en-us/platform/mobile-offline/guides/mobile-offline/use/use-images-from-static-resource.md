---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dc42a2412cda8cb8f034996309f449945f5c083c68393e9fa0c2e4c42daf193
title: Use Images Uploaded as Static Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-images-from-static-resource.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-static-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d452c38ca5ce1f28413d70ee8b53b95a82dbfb821b302503c9f2096fedcc5902
products:
  - Mobile App
---

# Use Images Uploaded as Static Resources

Static resources are a method for packaging one or more images, stylesheets, or JavaScript files for use within Lightning web components, and other Salesforce customization features.

Referencing an image stored in a Static Resource is straightforward, and fully documented. We present only a simple example here. See [Access Static Resources](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_resources) the _Lightning Web Component Developer Guide_ for complete details.

The critical elements of an offline-ready implementation are:

- Access the URL of the resource by importing it using the `@salesforce/resourceUrl` module.
- Provide the image URL via a getter function.
- Use the getter function for the `src` attribute of an `img` tag in your HTML template.

**important:** While there are other methods for referencing images in an LWC, the preceding elements are required for **offline** image access to function. The Komaci static analyzer looks for this specific pattern when determining images to prime. Additionally, your getter function must be **statically** analyzable. If its result can only be determined at runtime, the image can’t be primed.

## Example

```javascript
// imageFromStaticResource.js
import { LightningElement } from "lwc";
import TRAILHEAD_LOGO from "@salesforce/resourceUrl/trailhead_logo";

export default class ImageFromStaticResource extends LightningElement {
  get trailheadLogoUrl() {
    return TRAILHEAD_LOGO;
  }
}
```

**note:** LWC Offline doesn’t support archive static resources at this time. While you can upload each image as a separate static resource, we recommend that you use Content Assets, which do support archive files, for collections of related images. See [Use Images Uploaded as Asset Files](https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-contentasset.md).

With the image URL provided by the getter function in the preceding component JavaScript, referencing the image in the HTML template is just like referencing any image in HTML. Use it in the `src` attribute of an HTML `img` tag.

```html
<!-- imageFromStaticResource.html -->
<template>
  <lightning-card>
    Display an image directly from a static resource: {trailheadLogoUrl}
  </lightning-card>

  <template if:true="{trailheadLogoUrl}">
    <img src="{trailheadLogoUrl}" />
  </template>
</template>
```

**See Also**

- [_Salesforce Help:_ Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources.htm&type=5)
- [_Lightning Web Components Developer Guide:_ Access Static Resources](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_resources)
- [_Lightning Web Components Developer Guide:_ `@salesforce/resourceUrl`in `@salesforce` Modules](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_salesforce_modules)
