---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65c2ea7cc3423fe1aac0b094b1c3685a40a22947f02fc8aa7574e36cc692dfdb
title: Swarming | Unarchive Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_swarming_unarchive_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_swarming_unarchive_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fcab8aeaec346eee82b9d80d5563e2d2b17f46ff50a6cfed26007ad89e2504b
description: Unarchives the Slack channel associated with a Swarm, ensures that the channel is eligible, updates related records and members, checks Slack integration, retrieves channel and swarm details, and handles errors.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Swarming | Unarchive Channel

Unarchives the Slack channel associated with a Swarm, ensures that the channel is eligible, updates related records and members, checks Slack integration, retrieves channel and swarm details, and handles errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions with the Einstein for Service add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178699e82">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178699e82 ">To execute actions in Agentforce (Default):</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178699e82 ">Use Agentforce Default Agent</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178699e82 ">To use prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178699e82 ">Prompt Template User</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UnarchiveChannel</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">swarmId</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">collaborationAppId, isOmniSkillsRoutingEnabled, isPrivate, swarmMembers, wasUnarchived</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>