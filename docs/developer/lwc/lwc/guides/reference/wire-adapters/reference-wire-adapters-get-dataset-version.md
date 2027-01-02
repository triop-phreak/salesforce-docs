---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88505974faebcbf118ad3d255a1cb50efcf11efef1244cbdbf182ddfaa383d8e
title: getDatasetVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataset-version.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataset-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb37da73b12dbbc43a9c951ebaab02d4dd881d632c50b7aa2bb7d2f0f683ed99
products:
  - Salesforce Platform
---
# `getDatasetVersion`

Retrieves a specific CRM Analytics dataset version by dataset ID or developer name and version ID.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDatasetVersion } from "lightning/analyticsWaveApi";

export default class GetDatasetVersion extends LightningElement {
  @api idOrApiName; // or fetch the dataset ID or developer name
  @api vId; // or fetch the version id
  @wire(getDatasetVersion, {
    datasetIdOrApiName: "$idOrApiName",
    versionId: "$versionId",
  })
  onGetDatasetVersion({ data, error }) {
    if (error) {
      console.log("getDatasetVersion(${vId}) ERROR:", error);
    } else if (data) {
      console.log("getDatasetVersion(${vId}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/datasets/${datasetIdOrApiName}/versions/${versionId}
```

`getDatasetVersion` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets_id_versions_id.htm).

## Parameters

| Parameter Name       | Type   | Description                              | Required?                                  |
| -------------------- | ------ | ---------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The ID or developer name of the dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `versionId`          | String | The ID of the dataset version.           | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataset Version](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset_version.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
