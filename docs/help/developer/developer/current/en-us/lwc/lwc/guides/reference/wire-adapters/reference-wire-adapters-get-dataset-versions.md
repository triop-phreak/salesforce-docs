---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4a71efbbd63746f6a63bc91149dedbc91b8410dcb46902cdd676d1af099db16
title: getDatasetVersions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataset-versions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataset-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2dd2ed377af4796ec77a5fd6110d9cee0d509610865911b121099a71d73c00a
products:
  - Salesforce Platform
---
# `getDatasetVersions`

Retrieves a list of CRM Analytics dataset versions for a specific dataset.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDatasetVersions } from "lightning/analyticsWaveApi";

export default class GetDatasetVersions extends LightningElement {
  @api idOrApiName; // or fetch the dataset ID or developer name
  @wire(getDatasetVersions, {
    datasetIdOrApiName: "$idOrApiName",
  })
  onGetDatasetVersions({ data, error }) {
    if (error) {
      console.log("getDatasetVersions(${idOrApiName}) ERROR:", error);
    } else if (data) {
      console.log("getDatasetVersions(${idOrApiName}) RESPONSE:", data.versions);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/datasets/${datasetIdOrApiName}/versions
```

`getDatasetVersions` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_datasets_id_versions.htm).

## Parameters

| Parameter Name       | Type    | Description                                                                                        | Required?                                  |
| -------------------- | ------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String  | The ID or developer name of the dataset.                                                           | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `createdAfter`       | String  | Filters the collection to include only dataset versions created after a specific timestamp.        |                                            |
| `createdBefore`      | String  | Filters the collection to include only dataset versions created before a specific timestamp.       |                                            |
| `includeArchived`    | Boolean | Filters the collection to include archived dataset versions in the collection. Default is `false`. |                                            |

## Returns

- `data`—[Dataset Version Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset_version_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
