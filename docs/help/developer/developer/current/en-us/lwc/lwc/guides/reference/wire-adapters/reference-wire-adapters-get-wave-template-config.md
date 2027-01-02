---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6491298a1ca1dccb7b59b5574dab9479798bde719edaff98c373b262964bc041
title: getWaveTemplateConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-template-config.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-template-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41b66cf1b477388809476b9b2af9b4b0ef615e5ccf6b70b5045b4f566757b3ca
products:
  - Salesforce Platform
---
# `getWaveTemplateConfig`

Retrieves the configuration for a CRM Analytics template.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveTemplateConfig } from "lightning/analyticsWaveApi";

export default class GetWaveTemplateConfig extends LightningElement {
  @api templateID; // or fetch the ID
  @wire(getWaveTemplateConfig, {
    templateIdOrApiName: "$templateId",
  })
  onGetWaveTemplateConfig({ data, error }) {
    if (error) {
      console.log("getWaveTemplateConfig(${templateId}) ERROR:", error);
    } else if (data) {
      console.log("getWaveTemplateConfig(${templateId}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/templates/${templateIdOrApiName}/configuration
```

`getWaveTemplateConfig` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_configuration.htm).

## Parameters

| Parameter Name        | Type    | Description                                                                                                                                                  | Required?                                  |
| --------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `templateIdOrApiName` | String  | The ID or developer name of the template.                                                                                                                    | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `disableApex`         | Boolean | Indicates whether Apex integration hooks are disabled (`true`) or not (`false`).                                                                             |                                            |
| `options`             | String  | Filters the configuration by template visibility options. <ul><li>`CreateApp`</li><li>`ManageableOnly`</li><li>`OrgCanViewOnly`</li><li>`ViewOnly`</li></ul> |                                            |

## Returns

- `data`—[Template Configuration](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_template_configuration.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
