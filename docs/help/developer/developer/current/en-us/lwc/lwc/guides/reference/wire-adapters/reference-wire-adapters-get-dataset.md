---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1924033fa9f55404e78077b55f1bc0596f8091c427927381809e73e3b0d8831
title: getDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42c5690c256b8624ca73e55a3be667dfbafcb87ec4ae2dca746fec0f341676e6
products:
  - Salesforce Platform
---
# `getDataset`

Retrieves a specific CRM Analytics dataset by ID or developer name.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getDataset } from "lightning/analyticsWaveApi";

export default class GetDataset extends LightningElement {
  @api idOrApiName; // or fetch the ID or developer name
  @wire(getDataset, {
    datasetIdOrApiName: "$idOrApiName",
  })
  onGetDataset({ data, error }) {
    if (error) {
      console.log("getDataset(${idOrApiName}) ERROR:", error);
    } else if (data) {
      console.log("getDataset(${idOrApiName}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/datasets/${datasetIdOrApiName}
```

`getDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataset_id.htm).

## Parameters

| Parameter Name       | Type     | Description                              | Required?                                  |
| -------------------- | -------- | ---------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | `String` | The ID or developer name of the dataset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataset.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
