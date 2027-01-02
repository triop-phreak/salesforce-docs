---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b48d0c62ea254db9a0681033b3f1e9e9f71e42047bd306fe62de15ac310f26e6
title: getWaveFolder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-folder.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6351ca8271135aa57b5756ed905532f9ee768f5d021260497dffc540282e092
products:
  - Salesforce Platform
---
# `getWaveFolder`

Retrieves a specific CRM Analytics app or folder.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveFolder } from "lightning/analyticsWaveApi";

export default class GetWaveFolder extends LightningElement {
  @api folderID; // or fetch the ID
  @wire(getWaveFolder, {
    folderId: "$folderID",
  })
  onGetWaveFolder({ data, error }) {
    if (error) {
      console.log("getWaveFolder(${folderId}) ERROR:", error);
    } else if (data) {
      console.log("getWaveFolder(${folderId}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/folders/${folderId}
```

`getWaveFolder` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_folders_id.htm).

## Parameters

These parameters are optional.

| Parameter Name             | Type   | Description                                                                                                                                                                |
| -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disableMru`               | String | Indicates whether to update the MRU (`true`) or not (`false`). The default is `false`.                                                                                     |
| `mobileOnlyFeaturedAssets` | String | Filters the response to only return a folder which contain dashboards that are enabled for the CRM Analytics mobile app (`true`) or not (`false`). The default is `false`. |

## Returns

- `data`—[Wave Folder](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_wave_folder.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
