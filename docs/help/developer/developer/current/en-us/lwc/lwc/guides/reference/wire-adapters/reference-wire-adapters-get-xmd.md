---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9101a78d42884de5365b11930f140928753d9d1bca30a9578861ada42e5f2ece
title: getXmd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-xmd.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-xmd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f5431210467d3d0b3798394fa0044265b20dc88b32b39484bff8de3777ac990
products:
  - Salesforce Platform
---
# `getXmd`

Retrieves a specific CRM Analytics extended metadata type (Xmd) for a version of a dataset.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getXmd } from "lightning/analyticsWaveApi";

export default class GetXmd extends LightningElement {
  @api idOrApiName; // or fetch the ID or dev name
  @api vId; // or fetch the version ID
  type = "Main";
  @wire(getXmd, {
    datasetIdOrApiName: "$idOrApiName",
    versionId: "${vId}",
    xmdType: "${type}",
  })
  onGetXmd({ data, error }) {
    if (error) {
      console.log(`getXmd(${idOrApiName}, ${versionId}, ${xmdType}) ERROR:`, error);
    } else if (data) {
      console.log(`getXmd(${idOrApiName}, ${versionId}, ${xmdType}) RESPONSE:`, data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/datasets/${datasetIdOrApiName}/versions/${versionId}/xmds/${xmdType}
```

`getXmd` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_xmd_main.htm).

## Parameters

| Parameter Name       | Type   | Description                                                                            | Required?                                  |
| -------------------- | ------ | -------------------------------------------------------------------------------------- | ------------------------------------------ |
| `datasetIdOrApiName` | String | The ID or developer name of the dataset.                                               | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `versionId`          | String | The ID of the dataset version.                                                         | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `xmdType`            | String | The xmd type. <ul><li>`Asset`</li><li>`Main`</li><li>`System`</li><li>`User`</li></ul> | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Xmd](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_xmd.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
