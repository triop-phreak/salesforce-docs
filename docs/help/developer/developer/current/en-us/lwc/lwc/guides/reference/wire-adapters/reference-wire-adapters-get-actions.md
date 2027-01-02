---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a259bdaf69a23e511bfeea754a80340f6e4156daaf3dfbab23766e35e5bb136
title: getActions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 642ad4d21cf946cd78481a2474cc651d06348b40ac2c3a36a34bdd2fbb207f06
products:
  - Salesforce Platform
---
# `getActions`

Retrieves a collection of Salesforce actions available to a CRM Analytics user.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getActions } from "lightning/analyticsWaveApi";

export default class GetActions extends LightningElement {
  @api userId; // this is the CRM Analytics user ID
  @wire(getActions, {
    entityId: "$userId",
  })
  onGetActions({ data, error }) {
    if (error) {
      console.log("getActions ERROR:", error);
    } else if (data) {
      console.log("getActions RESPONSE:", data.actions);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/actions/${entityId}
```

`getActions` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_actions.htm).

## Parameters

| Parameter Name | Type   | Description                       | Required?                                  |
| -------------- | ------ | --------------------------------- | ------------------------------------------ |
| `entityId`     | String | The ID of the CRM Analytics user. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Action Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_action_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
