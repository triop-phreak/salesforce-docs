---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f4b6ca93c0f96f01c5028578c5dc875cd59598e2114ef757d3b0a90882ec934
title: Personalization | Get Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_personalization_get_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_personalization_get_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53fb3866df674229ad6a5c2ae588e5de285a148aa6dc0a27c9f7f3b775326a4e
description: Provides an agent with personalized context from Data Cloud to help it select the most appropriate next action in customer interactions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Personalization | Get Context

Provides an agent with personalized context from Data Cloud to help it select the most appropriate next action in customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d66384e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66384e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d66384e77 d66384e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">PersonalizeContext</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_configure_get_context_action.htm&amp;language=en_US" target="_blank">Configure Personalization: Get Context Action</a></td></tr></tbody></table>

## Guidelines and Considerations

- The current action is restricted to analyzing only the profile data graph of the individual to retrieve any contextual information.