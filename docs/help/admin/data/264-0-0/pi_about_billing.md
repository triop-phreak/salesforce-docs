---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ec11393d5694ddbf4fac334d75effa66590c60efb23bc457669f1d4cb2a7d69
title: Billing Considerations for Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827f49fa31938694ee951d62c8bf83a70d110d8f1a5031ffdb8d03c089e1987c
description: The process optimization agent in Apromore uses Data 360 as its data lakehouse and query engine. The agent in Apromore uses Flex Credits. Use of Apromore impacts the consumption of credits in the usage types. The process optimization agent is separate from Salesforce Agentforce.
products:
  - Data 360
release: "264"
---
# Billing Considerations for Apromore

The process optimization agent in Apromore uses Data 360 as its data lakehouse and query engine. The agent in Apromore uses Flex Credits. Use of Apromore impacts the consumption of credits in the usage types. The process optimization agent is separate from Salesforce Agentforce.

Use Digital Wallet to check which consumption cards are active in your org, find out how many credits are available on each card, and determine how many credits have been consumed in each usage type.

Some usage types aren’t metered for certain licenses or editions, such as a Data 360 Profiles license or Agentforce 1 Edition. Check your licenses and review license documentation for more information.

## Data 360 Usage

Data queries and data transforms initiated in Apromore are unmetered, so they don't consume credits. Unmetered usage is subject to limits. For Apromore limits, see [Limits and Considerations](https://help.salesforce.com/s/articleView?id=data.pi_limits.htm&release=264.0.0&type=5 "Review the limits that apply to Apromore to plan your implementation and avoid hitting system thresholds."). For Data 360 query and transform limits, see [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).

Apromore requires a Data 360 org on the Flex Credits model. You can't use Data Services credits for Apromore usage. For more information, see [Flex Credits Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US). To check multipliers for each usage type, see the [Multipliers for Data Services Rate Card](https://www.salesforce.com/data/rates/multipliers/) or the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

## Process Optimization Agent and Generative AI Usage

The process optimization agent in Apromore consumes Flex Credits for the Prompt-Based (Embedded) AI usage type. For more information, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US).

To check multipliers for each usage type, see the [Agentforce & Data 360 Flex Credits Rate Card](https://www.salesforce.com/agentforce/rates/). The cost of each credit is determined by your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Digital Wallet Consumption Card">
        <caption>Digital Wallet Consumption Card</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29464e114">Digital Wallet Consumption Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29464e117">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29464e120">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29464e123">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Consumption Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e114 ">Flex Credits</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e117 ">Standard Prompts, Basic Prompts, Advanced Prompts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e120 ">Usage depends on the number of direct LLM gateway requests and which
              Salesforce-managed models you use. To learn how Salesforce calculates tokens and
              which usage types apply, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;language=en_US&amp;type=5" target="_blank">Large Language Model Support</a>.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d29464e123 ">
              <p>When you use the process optimization agent in <span>Apromore</span>, you consume
                Prompt-Based (Embedded) AI Usage credits. In the UI, this feature is labeled
                Agentforce. LLM gateway calls count as standard, basic, or advanced prompts,
                depending on the model providers available in your Salesforce org and <span>Apromore</span>'s default model selection order. </p>
              <p><span>Apromore</span> selects
                models in this order:</p>
              <ul>
                <li>Primary model: Claude Sonnet 4.6 and later through Amazon Bedrock</li>

                <li>Primary fallback: OpenAI GPT (latest model)</li>

                <li>Secondary fallback: Google Vertex AI/Gemini (latest model)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>