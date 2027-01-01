---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa74d3de20003188604ac828f27a637a055fdb5904665d8441b09f173faca99
title: Revenue | Explain Quote Line Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_explain_quote_line_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_explain_quote_line_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd45303fc2b5a4e32fd9b915d1b89115823d9adc242bf8cc34c10c71e0af2c24
description: Converts a quote line item's Revenue Insight calculation details from JSON into a plain-language answer to the user's question.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Explain Quote Line Recommendation

Converts a quote line item's Revenue Insight calculation details from JSON into a plain-language answer to the user's question.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Foundations.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d190573e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d190573e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d190573e67 d190573e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">ExplainQuoteLineRecommendation</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ExplainQuoteLineRecommendation</td>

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

- User Query - The user's question about the calculation details.
- Calculation Details - A string containing the calculation details from the matched recommendation in JSON format.

Output

- Prompt Response - The plain-language answer generated from the supplied calculation details.
- Prompt Generation ID - The prompt generation identifier.