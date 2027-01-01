---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70ce5bc02c1f9534127fd6d20036455fb0a80eb97f40c6a697cf11954e50cd45
title: Slack | Search Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_slack_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_slack_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b47640d3d3a357d9b8915a05b8f1f0028019d2c7fd96f88f536e6c12c93eea9a
description: Searches public Slack messages for the requested information.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Slack | Search Slack

Searches public Slack messages for the requested information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d169513e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169513e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d169513e77 d169513e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SearchSlack</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack" target="_blank">Set up and manage Agentforce in Slack.</a></td></tr></tbody></table>

## Guidelines and Considerations

- The agent searches only in public messages in workspaces a Slack Admin has added the agent to.
- [Set up and manage Agentforce in Slack.](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack)
- [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).