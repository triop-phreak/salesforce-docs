---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13557a04f099ce3837f3c5d2e05c9a747e74652da3e6b038795fd36df9ab0c70
title: getReplicatedDatasets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-replicated-datasets.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-replicated-datasets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52c2ca2a2138a91f35a0d18bc738e88fbcafe3a8c71a8b7d55ca8eff80bd4e79
products:
  - Salesforce Platform
---
# `getReplicatedDatasets`

Retrieves a collection of CRM Analytics replicated datasets, also known as connected objects.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getReplicatedDatasets } from "lightning/analyticsWaveApi";

export default class GetReplicatedDatasets extends LightningElement {
  @wire(getReplicatedDatasets, {
    category: "Output",
  })
  onGetReplicatedDatasets({ data, error }) {
    if (error) {
      console.log("getReplicatedDatasets ERROR:", error);
    } else if (data) {
      console.log("getReplicatedDatasets RESPONSE:", data.replicatedDatasets);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/replicateddatasets
```

`getReplicatedDatasets` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_replicateddatasets.htm).

## Parameters

These parameters are optional.

| Parameter Name | Type    | Description                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `category`     | String  | Filters the collection to include only connected objects of the specified category. <ul><li>`Input`</li><li>`Output`</li></ul> |
| `connector`    | String  | Filters the collection to include only connected objects belonging to the specified CRM Analytics connector.                   |
| `includeLive`  | Boolean | Filters the collection to include live datasets. The default is `false`.                                                       |
| `q`            | String  | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token.                |
| `sourceObject` | String  | Filters the collection to include only connected objects belonging to the specified source object.                             |

## Returns

- `data`—[Replicated Dataset Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_replicated_dataset_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
