---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f25936db6408ed840bf62a24a5ddd602946750187cf1f03cbe7ebb30b8faed4
title: getWaveTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-template.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f3bd2d26e79aef2cb753a73b2f8195db592ea787bd239f736d198f828cc624f
products:
  - Salesforce Platform
---
# `getWaveTemplate`

Retrieves a CRM Analytics template.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveTemplate } from "lightning/analyticsWaveApi";

export default class GetWaveTemplate extends LightningElement {
  @api templateID; // or fetch the ID
  @wire(getWaveTemplate, {
    templateIdOrApiName: "$templateId",
  })
  onGetWaveTemplate({ data, error }) {
    if (error) {
      console.log("getWaveTemplate(${templateId}) ERROR:", error);
    } else if (data) {
      console.log("getWaveTemplate(${templateId}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/templates/${templateIdOrApiName}
```

`getWaveTemplate` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_id.htm).

## Parameters

| Parameter Name        | Type   | Description                                                                                                                               | Required?                                  |
| --------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `templateIdOrApiName` | String | The ID or developer name of the template.                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `options`             | String | Template visibility options to apply to the collection results. <ul><li>`CreateApp`</li><li>`ManageableOnly`</li><li>`ViewOnly`</li></ul> |                                            |

## Returns

- `data`—[Template](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_template.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
