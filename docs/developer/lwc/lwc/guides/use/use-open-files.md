---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1c9f8adc94f7b125ec41535f28abc6a4300b6bb80499fb0b2b1e61fce4dd9c9
title: Open Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-open-files.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-open-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c29523b46fb1a136051d39a83a8c322475ddc13b7fa363b6630ec9da2a338de2
products:
  - Salesforce Platform
---
# Open Files

To open one or more file records in Lightning Experience and the Salesforce app, use the navigation service, `lightning/navigation`. The navigation service opens the preview of one or more files in a modal dialog in Lightning Experience, or triggers a file download in the Salesforce app on mobile devices.

## Open Files with a Page Reference

The navigation service uses a [`PageReference`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md), which describes a page, or in this case, a file.

Use a page reference with `'type': 'standard__namedPage'` and a `pageName` attribute of `filePreview`.

The `filePreview` named page value supports the ContentDocument and ContentHubItem (external files) objects. The `filePreview` named page value is supported in Lightning Experience and all versions of the mobile app. It isn’t supported in other containers, such as Lightning Components for Visualforce, Lightning Out 2.0 and Lightning Out (beta), or Experience Cloud sites. The page value isn’t supported even if you access these containers inside Lightning Experience or the Salesforce mobile app.

## Example: Open a File Record

This example opens the record with ID `069xx0000000001AAA` in Lightning Experience and the Salesforce app.


```html
<!-- openFileSample.html -->
<template>
  <div>
    <a onclick={navigateToFiles}>Navigate To Files</a>
  </div>
</template>
```

```javascript
// openFileSample.js
import { LightningElement } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class OpenFileSample extends NavigationMixin(LightningElement) {
  navigateToFiles() {
    this[NavigationMixin.Navigate]({
      type: "standard__namedPage",
      attributes: {
        pageName: "filePreview",
      },
      state: {
        recordIds: "069xx0000000001AAA,069xx000000000BAAQ",
        selectedRecordId: "069xx0000000001AAA",
      },
    });
  }
}
```

The `recordIds` property is a comma-separated list of all record IDs available for download.

In Lightning Experience, the record specified in `selectedRecordId` downloads first. The user can switch to the other records by clicking the arrows in the app. The desktop file previewer offers image and SVG-based multi-page office documents preview, presentation mode, and quick access to file actions like share, download, upload, and delete.

In the Salesforce app, a single file downloads when the event is fired. If `selectedRecordId` is specified, that file downloads. If `selectedRecordId` isn’t specified, the first file in the `recordIds` list downloads. Depending on the device, a native preview of the file displays.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has a [navToFilesHome](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/navToFilesHome) component that demonstrates navigating to Files home.

**See Also**

- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md)
- [Salesforce Object Reference Guide: ContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocument.htm)
- [Salesforce Object Reference Guide: ContentHubItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contenthubitem.htm)
