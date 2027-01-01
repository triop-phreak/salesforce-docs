---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b42c9217b241ec8e079b86e639877b7d047921dc73dc6207567ea2818099d39
title: "Subagent: Quote Summary Recommendations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_quote_summary_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_summary_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eb6bebde7b1589935de1d227d0342856245254e5e43c2d50207ebbd3eefbc6a
description: Help users retrieve the recommendation summary at the quote level for a resolved quote.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Quote Summary Recommendations

Help users retrieve the recommendation summary at the quote level for a resolved quote.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">QuoteSummaryRecommendations</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_quote_recc_summary.htm&amp;language=en_US" target="_blank">Get Quote Recommendation Summary</a></p>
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
| "Find the Laptop Quote." | Query Records | The agent queries for the quote by name and returns the matching record. |
| "Pull up the quote for Acme's laptop order." | Query Records | The agent queries for the quote matching the description and returns the matching record. |
| "Show me the recommendation for the Laptop Quote." | Get Quote Recommendation Summary | The agent retrieves the current recommendation summary for the Laptop Quote and returns it. |
| "What are the recommendations for the Laptop Quote?" | Get Quote Recommendation Summary | The agent looks up the current recommendation summary for the Laptop Quote and returns it. |