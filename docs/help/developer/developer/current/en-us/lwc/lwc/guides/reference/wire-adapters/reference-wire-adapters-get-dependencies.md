---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b33c669709d04c2912af5e9fe8430da0de77293016f89b0ff52e8bdb28ee4651
title: getDependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dependencies.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eced209988131fd0db627e3732c738742550a618965fc576c6ea4f226aff8cb4
products:
  - Salesforce Platform
---
# `getDependencies`

Returns the dependencies for an asset. The dependencies resource returns only assets for which the user has view access.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getDependencies } from "lightning/analyticsWaveApi";

export default class GetDependencies extends LightningElement {
  @api aId; // this is the CRM Analytics asset ID
  @wire(getDependencies, {
    assetId: "$aId",
  })
  onGetDependencies({ data, error }) {
    if (error) {
      console.log("getDependencies ERROR:", error);
    } else if (data) {
      console.log("getDependencies RESPONSE:", data.dependencies);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dependencies/${assetId}
```

`getDependencies` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dependencies.htm).

## Parameters

| Parameter Name | Type   | Description                        | Required?                                  |
| -------------- | ------ | ---------------------------------- | ------------------------------------------ |
| `assetId`      | String | The ID of the CRM Analytics asset. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Dependency Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dependency_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
