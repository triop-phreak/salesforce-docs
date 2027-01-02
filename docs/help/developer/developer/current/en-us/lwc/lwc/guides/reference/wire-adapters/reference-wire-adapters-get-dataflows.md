---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c60e793e477e1d989be693e0f27d07a0b3e550cb202ed7f5cc2ad5abbd275b
title: getDataflows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-dataflows.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-dataflows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65725a2ad079d54fec63aefc2fb7d5d14595baaeb4b240dba0abf07566c55b83
products:
  - Salesforce Platform
---
# `getDataflows`

Retrieves a collection of CRM Analytics dataflows.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getDataflows } from "lightning/analyticsWaveApi";

export default class GetDataflows extends LightningElement {
  @wire(getDataflows)
  onGetDataflows({ data, error }) {
    if (error) {
      console.log("getDataflows ERROR:", error);
    } else if (data) {
      console.log("getDataflows RESPONSE:", data.dataflows);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/dataflows
```

`getDataflows` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_dataflows.htm).

## Parameters

This parameter is optional.

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                             |
| -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q`            | String | Search terms. Individual terms are separated by spaces. A wildcard is automatically appended to the last token in the query string. If the user's search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URL along with any other special characters. |

## Returns

- `data`—[Dataflow Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_dataflow_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
