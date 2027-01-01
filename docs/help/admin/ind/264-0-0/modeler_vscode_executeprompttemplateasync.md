---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c3d995ed1012d58ec17ea7f8663245117bf4b2033ceb68c9b01b308d6aba93
title: executePromptTemplateAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_executeprompttemplateasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_executeprompttemplateasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a67a2cacaf0edebdc7f36a2d95d280bd0a73f5a313da3e3ec1c576936baf060
description: Sends a REST request to the Einstein Prompt Template service to generate prompt text asynchronously using a specific prompt template.
products:
  - Consumer Goods
release: "264"
---
# executePromptTemplateAsync()

Sends a REST request to the Einstein Prompt Template service to generate prompt text asynchronously using a specific prompt template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Parameters

`payload`: A single object containing all parameters for the prompt generation. This object must include:

- `promptBuilderID`: The string ID of the prompt template to use.
- `inputParams`: An array of objects. See [Einstein Prompt Template Generations](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce) for details.
- `additionalConfig` : Optional. If necessary, specify the maximum number of tokens to generate using maxToken. Other parameters such as `isPreview`, `numGenerations`, and `outputLanguage` aren’t supported. See [Einstein LLM Additional Configuration Input](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce).

## Returns

This function returns a Promise.

- On Resolution (string): If the call is successful, the Promise resolves with a prompt text.
- On Rejection (Error): If the call fails, the Promise is rejected with an error. For example, the device is offline, Agentforce is unavailable, or parameters are invalid.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
const payload = {
    promptBuilderID: "einstein_gpt_summarizeAccountDefault",
    inputParams: [
    {
    name: "Account",
    value: {
    name: "id",
    value: "801Ws00003AZgY1IAL"
    }
    }
    ],
    additionalConfig: {
    maxTokens: 1024
    }
    };
```