---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79f1ae7c490adf1cdf69982ea3b22e4e991feeda6241cd9308ea3e70f7427883
title: getWaveTemplateReleaseNotes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-wave-template-release-notes.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-wave-template-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8fad0afc40eaac87dc6f04ef8e10726bd7754782e5718d32ac72388f83de999
products:
  - Salesforce Platform
---
# `getWaveTemplateReleaseNotes`

Retrieves the release notes for a CRM Analytics template.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { getWaveTemplateReleaseNotes } from "lightning/analyticsWaveApi";

export default class GetWaveTemplateReleaseNotes extends LightningElement {
  @api templateID; // or fetch the ID
  @wire(getWaveTemplateReleaseNotes, {
    templateIdOrApiName: "$templateId",
  })
  onGetWaveTemplateReleaseNotes({ data, error }) {
    if (error) {
      console.log("getWaveTemplateReleaseNotes(${templateId}) ERROR:", error);
    } else if (data) {
      console.log("getWaveTemplateReleaseNotes(${templateId}) RESPONSE:", data);
    }
  }
}
```

## CRM Analytics API Resource

```html
GET /wave/templates/${templateIdOrApiName}/releasenotes
```

`getWaveTemplateReleaseNotes` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_id_releasenotes.htm).

## Parameters

| Parameter Name        | Type   | Description                               | Required?                                  |
| --------------------- | ------ | ----------------------------------------- | ------------------------------------------ |
| `templateIdOrApiName` | String | The ID or developer name of the template. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`—[Template Release Notes](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_template_release_notes.htm)
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)
