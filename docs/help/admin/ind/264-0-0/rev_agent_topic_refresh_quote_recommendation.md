---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 840499d954b626c55e0f5b242a64778afa03aef3749b5f40d30528c8537db2dd
title: "Subagent: Refresh Quote Recommendation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_refresh_quote_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_refresh_quote_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 019fe18dee4c6b23b2bf3b9d3d0ae5e6ea988d2b6195413a558a7a8f185b1a03
description: Help users refresh, recalculate, or regenerate the revenue recommendations for a quote's line items, including re-checking for active promotions.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Refresh Quote Recommendation

Help users refresh, recalculate, or regenerate the revenue recommendations for a quote's line items, including re-checking for active promotions.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">Expiring AssetsRenewal</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_refresh_quote_recommendation.htm&amp;language=en_US" target="_blank">Refresh Quote Recommendation</a></p>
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
| "Refresh recommendations for product Slack." | Query Records | The agent queries the product and returns them for the recommendation refresh. |
| "Pull up the line items on the Salesforce Enterprise product." | Query Records | The agent queries the quote line items and returns them for the recommendation refresh. |
| "Recalculate the recommendations for Slack to pick up any new promotions." | Refresh Quote Recommendations | The agent refreshes the revenue insight recommendations for the specified product and returns the status of the refresh. |
| "Regenerate the quantity and promotion recommendations for the Salesforce Enterprise product." | Refresh Quote Recommendations | The agent refreshes the revenue insight recommendations for the specified product and returns the status of the refresh. |