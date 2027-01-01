---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3e00ed0b3969a107c73fc52841d007c5a4bd50ebd93ae62f935bdc9cdd24925
title: Revenue | Refresh Quote Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_refresh_quote_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_refresh_quote_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bd7f5566535a30f946bdb66f7dc96cd72d0427227afc340f46724a701625247
description: Refreshes the revenue insight recommendations for the specified line items on a quote.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Refresh Quote Recommendation

Refreshes the revenue insight recommendations for the specified line items on a quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d62876e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62876e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62876e67 d62876e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RefreshQuoteRecommendations</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">refreshQuoteRecommendations</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Input

- Quote ID - The ID of the quote whose line-item recommendations should be refreshed.
- Quote Line Item IDs - The IDs of the quote line items to include in the recommendation refresh.

Output

- Status - The overall status of the refresh.