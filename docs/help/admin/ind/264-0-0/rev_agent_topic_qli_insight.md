---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 931f8c01175ac4d721d3ac47fa59e0cd49d46d0e71759dbfefc3c9b2bc5f8be7
title: "Subagent: Quote Line Item Insight"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_qli_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_qli_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87de257f7c3496cf57bdf882999848ae55fb37a6eb61e87ef5afe2aaa2ec4551
description: Help users retrieve the promotion and quantity update insights for a product on a resolved quote.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Quote Line Item Insight

Help users retrieve the promotion and quantity update insights for a product on a resolved quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">QuoteLineItemInsightCombined</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_find_quote_line_recommendation.htm&amp;language=en_US" target="_blank">Find Quote Line Recommendation</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_explain_quote_line_recommendation.htm&amp;language=en_US" target="_blank">Explain Quote Line Recommendation</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Actions Engaged | Agent Response |
| --- | --- | --- |
| "Show me the QuantumBit line on Laptop Quote." | Query Records | The agent queries the quote's line items and returns the matching product line. |
| "Pull up the quote for Acme's laptop order." | Query Records | The agent queries for the quote matching the description and returns the matching record. |
| "Show me the quantity insights for the product Laptop." | Find Quote Line Recommendation | The agent finds the quantity-update recommendation for the Laptop line item on the quote. |
| "Are there any active promotions on the Laptop line item?" | Find Quote Line Recommendation | The agent finds the promotion recommendation for the Laptop line item on the quote. |
| "Show me the insights for the product Laptop." | Explain Quote Line Recommendation | The agent converts the Laptop line item's recommendation calculation details into a plain-language explanation. |
| "Why is the agent recommending a quantity increase for the Laptop?" | Explain Quote Line Recommendation | The agent answers the user's question about the Laptop line item's recommendation, based on its calculation details. |