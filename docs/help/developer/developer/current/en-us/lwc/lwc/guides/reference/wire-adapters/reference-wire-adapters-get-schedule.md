---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcb19ee0bad09432ccccff53e25a18a6ab1e925cf4f814bf19270646dba68475
title: getSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-schedule.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60d6d07beca71c8d93d9e407d529b2212355431c4dc7e6e400038d970491f317
products:
  - Salesforce Platform
---
# `getSchedule`

Retrieves a schedule for a CRM Analytics recipe, dataflow, or data sync.

## Syntax

```javascript
import { LightningElement, api, wire } from "lwc";
import { getSchedule } from "lightning/analyticsWaveApi";

export default class GetSchedule extends LightningElement {
  @api id; // or fetch the ID
  @wire(getSchedule, {
    assetId: "$id",
  })
  onGetSchedule({ data, error }) {
    if (error) {
      console.log(`getSchedule(${id}) ERROR:`, error);
    } else if (data) {
      console.log(`getSchedule(${id}) RESPONSE:`, data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/asset/${assetId}/schedule
```

`getSchedule` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_schedule.htm).

## Parameters

| Parameter Name | Type   | Description                                   | Required?                                  |
| -------------- | ------ | --------------------------------------------- | ------------------------------------------ |
| `assetId`      | String | The ID of the dataflow, recipe, or data sync. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Schedule](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_schedule.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
