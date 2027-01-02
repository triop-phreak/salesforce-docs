---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b249d3877276e210c6d9b64d31289d0322917af486b67630ec369d156187916
title: validateWaveTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/analytics/reference-analytics-validate-wave-template.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-analytics-validate-wave-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5487febc586df3a1cdf226966e58866acf5c11fa859ac6278424a9e318da4561
products:
  - Salesforce Platform
---
# `validateWaveTemplate`

Validates a CRM Analytics template for org readiness.

## Syntax

```javascript
import { validateWaveTemplate } from 'lightning/analyticsWaveApi';
validateWaveTemplate({ templateIdOrApiName: string, templateValidateParam: TemplateValidateInput }): Promise<TemplateValidate>
```

## CRM Analytics API Resource

```html
POST /wave/templates/${templateIdOrApiName}/validate
```

`validateWaveTemplate` uses this [CRM Analytics API resource](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_resources_templates_validate.htm).

## Parameters

| Parameter Name          | Type   | Description                                                                                                                                                                                                       | Required?                                  |
| ----------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `templateIdOrApiName`   | String | The ID or API name of the CRM Analytics template.                                                                                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `templateValidateParam` | Object | The input to validate the template with. Use the [Template Validate Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_template_validation_input.htm). | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves with a [TemplateValidate](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_responses_template_validate.htm) response.

## Usage

Use `validateWaveTemplate` to allow users to validate a CRM Analytics app template for org readiness. This example shows how to pass in parameter values to override template variables during validation. The results are parsed from JSON to a string for better readability.

```javascript
import { LightningElement } from "lwc";
import { validateWaveTemplate } from "lightning/analyticsWaveApi";

export default class ValidateWaveTemplate extends LightningElement {
  results = "";

  async doValidateWaveTemplate() {
    this.results = "Loading...";
    try {
      const results = await validateWaveTemplate({
        templateIdOrApiName: "<id or api name here>",
        templateValidateParam: {
          // include any variable values to use, which override any template defaults for this call
          values: {
            variable1: "foo",
            variable2: { objectName: "Case" },
          },
        },
      });
      this.results = "Success:\n" + JSON.stringify(results, undefined, 2);
    } catch (e) {
      console.error("validateWaveTemplate error:", e);
      this.results = "Error:\n" + JSON.stringify(e, undefined, 2);
    }
  }
}
```
