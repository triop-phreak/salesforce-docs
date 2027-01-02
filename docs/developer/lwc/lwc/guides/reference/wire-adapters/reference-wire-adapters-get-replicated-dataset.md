---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c141a14a2a4d331106acf3d78dcde086b473b45f46f7ebaf0352d60ca75d566e
title: getReplicatedDataset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-replicated-dataset.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-replicated-dataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47150e3d423a1d7dffb9136bfbf8a7beb0197606854a711cc88482c8b33304c4
products:
  - Salesforce Platform
---
# `getReplicatedDataset`

Retrieves a specific CRM Analytics replicated dataset by ID, also known as a connected object.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getReplicatedDataset } from "lightning/analyticsWaveApi";

export default class GetReplicatedDataset extends LightningElement {
  @api rdId; // or fetch the ID
  @wire(getReplicatedDataset, {
    id: "$rdId",
  })
  onGetReplicatedDataset({ data, error }) {
    if (error) {
      console.log("getReplicatedDataset($id) ERROR:", error);
    } else if (data) {
      console.log("getReplicatedDataset($id) RESPONSE:", data.replicatedDatasets);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/replicateddatasets/{id}
```

`getReplicatedDataset` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets_id.htm).

## Parameters

| Parameter Name | Type   | Description                 | Required?                                  |
| -------------- | ------ | --------------------------- | ------------------------------------------ |
| `id`           | String | The ID of connected object. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Replicated Dataset](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_dataset.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
