---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e97512429a3af53b64e0ef48074409c34d41b9d10bf93f4b98b1fa02e6d79d
title: Sales | Prioritize Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_prioritize_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_prioritize_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9946e22bce9dbdf3c73cbd1886bacfcc408b453c0d187884687b735d3071cc9
description: Identifies a rep’s top sales opportunities and ranks them in order of priority based on specific instructions provided by the user or available opportunity data. An explanation for each opportunity’s rank is also returned.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Prioritize Opportunities

Identifies a rep’s top sales opportunities and ranks them in order of priority based on specific instructions provided by the user or available opportunity data. An explanation for each opportunity’s rank is also returned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on. Requires each user to have the Agentforce or Einstein add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176099e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176099e70 ">To view opportunity records:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176099e70 ">Read on Opportunity</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d176099e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">PrioritizeOpportunities</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">PrioritizeOpportunities</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

## Prioritize Opportunities and Prompt Templates

This agent action uses the Prioritize Opportunities prompt template. The prompt template uses the Get Opportunity Details flow, which calls the Get Record Prioritization Data standard invocable action to prioritize opportunity records.

## Considerations

- The action evaluates and prioritizes only opportunities you own.
- The action doesn’t filter opportunities by close date automatically. If you want to specify a close date or close date range, include it in your utterance.
- To change the prompt criteria or customize the prompt template based on your company’s needs, create a prompt template of the Record Prioritization type.