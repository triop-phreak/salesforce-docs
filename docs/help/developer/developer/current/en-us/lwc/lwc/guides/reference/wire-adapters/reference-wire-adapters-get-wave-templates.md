---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acc90275ae0c2788726b9727053143fc095092b1a651401e5986253d749438e8
title: getWaveTemplates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-templates.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5356ffc01432b90a1ed086cacfb5cfa084e7b30fb426fdca13c37faae17c7f9
products:
  - Salesforce Platform
---
# `getWaveTemplates`

Retrieves a collection of CRM Analytics templates.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveTemplates } from "lightning/analyticsWaveApi";

export default class GetWaveTemplates extends LightningElement {
  @wire(getWaveTemplates, {
    type: "App",
  })
  onGetWaveTemplates({ data, error }) {
    if (error) {
      console.log("getWaveTemplates ERROR:", error);
    } else if (data) {
      console.log("getWaveTemplates RESPONSE:", data.templates);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/templates
```

`getWaveTemplates` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates.htm).

## Parameters

These parameters are optional.

| Parameter Name | Type   | Description                                                                                                                                    |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `options`      | String | Template visibility options to apply to the collection results. <ul><li>`CreateApp`</li><li>`ManageableOnly`</li><li>`ViewOnly`</li></ul>      |
| `type`         | String | Template type to apply to the collection results. <ul><li>`App`</li><li>`Dashboard`</li><li>`Data`</li><li>`Embedded`</li><li>`Lens`</li></ul> |

## Returns

- `data`—[Template Collection](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_template_collection.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
