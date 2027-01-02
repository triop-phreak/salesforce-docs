---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa3266ca917103c0f449b2a691126ca5616a7e3bb6d593cee3e23824394b0c5c
title: getWaveFolders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-folders.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-folders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35f04479af8eac2b5a73fc7e28165319cf0bb3c60910b50f26564776ad3529a3
products:
  - Salesforce Platform
---
# `getWaveFolders`

Retrieves a collection of CRM Analytics apps or folders.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveFolders } from "lightning/analyticsWaveApi";

export default class GetWaveFolders extends LightningElement {
  @wire(getWaveFolders, {
    sort: "Name",
  })
  onGetWaveFolders({ data, error }) {
    if (error) {
      console.log("getWaveFolders ERROR:", error);
    } else if (data) {
      console.log("getWaveFolders RESPONSE:", data.folders);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/folders
```

`getWaveFolders` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders.htm).

## Parameters

These parameters are optional.

| Parameter Name             | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| -------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isPinned`                 | Boolean  | Filters the collection to include only folders that are pinned (`true`) or not (`false`). The default is `false`.                                                                                                                                                                                                                                                                                                                                       |
| `mobileOnlyFeaturedAssets` | Boolean  | Filters the collection to only contain folders that contain dashboards that are enabled for the CRM Analytics mobile app. The default is `false`.                                                                                                                                                                                                                                                                                                       |
| `page`                     | String   | Generated token that indicates the view of folders to be returned.                                                                                                                                                                                                                                                                                                                                                                                      |
| `pageSize`                 | Integer  | Number of items to be returned in a single page. Minimum is 1, maximum is 200, and the default is 25.                                                                                                                                                                                                                                                                                                                                                   |
| `q`                        | String   | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token.                                                                                                                                                                                                                                                                                                                                         |
| `scope`                    | String   | Scope type to apply to the collection results. <ul><li>`CreatedByMe`</li><li>`Mru` (Most Recently Used)</li><li>`SharedWithMe`</li></ul>                                                                                                                                                                                                                                                                                                                |
| `sort`                     | String   | Sort order to apply to the collection results. <ul><li>`App`</li><li>`CreatedBy`</li><li>`CreatedById`</li><li>`CreatedDate`</li><li>`FolderName`</li><li>`LastModified`</li><li>`LastModifiedBy`</li><li>`LastModifiedById`</li><li>`Location`</li><li>`Mru` (Most Recently Used, last viewed date)</li><li>`Name`</li><li>`Outcome`</li><li>`Owner`</li><li>`RefreshDate`</li><li>`RunDate`</li><li>`Status`</li><li>`Title`</li><li>`Type`</li></ul> |
| `templateFilters`          | String[] | Filters the collection to include only folders that match the filter value. <ul><li>`AppsConstructedByTemplate`</li><li>`AppsWithInstallHistory`</li></ul>                                                                                                                                                                                                                                                                                              |
| `templateSourceId`         | String   | Filters the collection to include only folders that are created from a specific template source.                                                                                                                                                                                                                                                                                                                                                        |

## Returns

- `data`—[Wave Folder Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_folder_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
