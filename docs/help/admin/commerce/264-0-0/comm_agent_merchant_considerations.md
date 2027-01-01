---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9290f7f563ed2f66f74bf7423128a31860f5d22cdf50dbe0edf7b6623ad7524
title: Considerations for Agentforce Merchandising for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_agent_merchant_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba60093bbe8a5e4b9fb0a583af74a35653c8804ddbfa2f6700c8d4dfa1dd21e
description: Keep these considerations in mind when using Agentforce Merchandising for B2B Stores.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Agentforce Merchandising for B2B Stores

Keep these considerations in mind when using Agentforce Merchandising for B2B Stores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Language and Locale Support

This feature supports English in these locales.

 
| Locale | Code |
| --- | --- |
| Locale1 | en\_LO |
| Locale2 | en\_LO |

## Large Language Model Support

This feature supports these models. For more information about LLM support for the AI agents platform and reasoning engine, see [Consideration for Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_considerations.htm&language=en_US).

| Model |
| --- |
| OpenAI GPT-4 Turbo |

## Einstein Trust Layer Service Support

This feature supports these Trust Layer services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d50869e160">Service</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d50869e163">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e160 ">Dynamic Grounding with Secure Data Retrieval</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e163 ">Not required</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e160 ">
              <p style="margin-bottom:0;" dir="ltr">Prompt Defense (System policies and prompt injection detection)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e163 ">Supported by the Platform (Employee Agent)</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e160 ">Data Masking</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e163 ">Not supported</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e160 ">Toxicity Detection</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e163 ">Supported (default from the platform)</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e160 ">Audit and Feedback</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d50869e163 ">Supported (default from the platform)</td>

          </tr>
        </tbody>
      </table>

## Region Support

Merchandising Agent doesn’t require geo-aware LLM request routing as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&language=en_US).

## Feature and Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities in either a production or sandbox environment consumes Einstein Requests and possibly Data 360 credits. To learn more, see [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

## Feature Limits

Rate Limits for LLM and LLM Credits are available for execution for an extra charge.

#### See Also

- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&type=5&language=en_US)
- [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5&language=en_US)
- [Einstein Generative AI Supported Languages and Locales](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_languages.htm&type=5&language=en_US)
- [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US)