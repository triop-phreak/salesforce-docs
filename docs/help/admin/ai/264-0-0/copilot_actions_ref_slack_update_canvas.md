---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b60e020920ed43ac32ab6f7e270a440e2d99bb1262615fd4cee7e00e4163123c
title: Slack | Update a Slack Canvas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_slack_update_canvas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_slack_update_canvas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda71db34014ce177fae58e894fbe7bb5fda78fb8f1b35705c5ed0309e326f9f
description: Updates a Slack canvas created earlier in the conversation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Slack | Update a Slack Canvas

Updates a Slack canvas created earlier in the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d79023e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79023e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d79023e77 d79023e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UpdateSlackCanvas</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack" target="_blank">Set up and manage Agentforce in Slack.</a></td></tr></tbody></table>

## Guidelines and Considerations

- The agent updates the Canvas only if it’s created in the same conversation.
- [Set up and manage Agentforce in Slack.](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack)
- [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).