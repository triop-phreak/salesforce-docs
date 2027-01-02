---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fb198fa1ab7ddd4f21d7314f815b107f331f19d557aee3dd1f812de2fa482b0
title: Use Images Uploaded as Asset Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/use/use-images-from-contentasset.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-images-from-contentasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4182731652011d12466598b2c7e0e3b2a8449b14a77d6f106d4a175905c083f1
products:
  - Mobile App
---

# Use Images Uploaded as Asset Files

Asset files are the modern alternative to static resources. Asset files are ideal for images that are used throughout your components and apps—for example, user interface elements like icons—or otherwise aren’t related to a specific record.

Referencing an image stored in an Asset file is straightforward, and fully documented. We present only a simple example here. See [Access Content Asset Files](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_content_assets) the _Lightning Web Component Developer Guide_ for complete details.

The critical elements of an offline-ready implementation are:

- Access the URL of the asset using the `@salesforce/contentAssetUrl` module.
- Provide the image URL via a getter function.
- Use the getter function for the `src` attribute of an `img` tag in your HTML template.

**important:** While there are other methods for referencing images in an LWC, the preceding elements are required for **offline** image access to function. The Komaci static analyzer looks for this specific pattern when determining images to prime. Additionally, your getter function must be **statically** analyzable. If its result can only be determined at runtime, the image can’t be primed.

## Example

```javascript
// imageFromAssetFile.js
import { LightningElement } from "lwc";
import ASSET_IMG from "@salesforce/contentAssetUrl/avatars-light-mode";
import ARCHIVE_IMG from "@salesforce/contentAssetUrl/branding-images";

export default class ImageFromAssetFile extends LightningElement {
  get assetUrl() {
    return ASSET_IMG;
  }

  get assetArchiveUrl() {
    return ARCHIVE_IMG + "&pathinarchive=images/logo-large.png";
  }
}
```

**note:** The `assetArchiveUrl` function in the preceding example appends a pathinarchive query parameter and value, using a “&” separator. The “&” isn’t used in examples in the standard LWC documentation. The need for the “&” separator is inconsistent between desktop and mobile today, and we consider this discrepancy to be a software defect. For now, adding the “&” separator generally works on both desktop and mobile, even though it results in a double “&&” on desktop.

With the image URL provided by the getter functions in the preceding component JavaScript, referencing the images in the HTML template is just like referencing any image in HTML. Use it in the `src` attribute of an HTML `img` tag.

```html
<!-- imageFromAssetFile.html -->
<template>
  <lightning-card>
    Display an image directly from an Asset file {assetUrl}
  </lightning-card>

  <template if:true="{assetUrl}">
    <img src="{assetUrl}" />
  </template>

  <lightning-card>
    Display an image from an archive Asset file {archUrl}
  </lightning-card>

  <template if:true="{assetArchiveUrl}">
    <img src="{assetArchiveUrl}" />
  </template>
</template>
```

**See Also**

- [_Salesforce Help:_ Asset Files](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5)
- [_Lightning Web Components Developer Guide:_ Access Content Asset Files](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_content_assets)
- [_Lightning Web Components Developer Guide:_ `@salesforce/contentAssetUrl`in `@salesforce` Modules](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_salesforce_modules)
