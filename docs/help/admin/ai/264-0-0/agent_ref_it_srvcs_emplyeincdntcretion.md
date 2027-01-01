---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a922b3b41f7f357439b6980ded4fb2c9f1a72c0920fbceb19c91b51a599c9ea
title: IT Service | Employee Incident Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_emplyeincdntcretion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_emplyeincdntcretion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d676966a959c4f108963cc45a64e1710ff086c30dbd174eb7b84fabc9b2f5afb
description: Creates an incident for employee issues from Agentforce conversations, if they can't resolve the issue with knowledge articles or if no articles exist. This action automatically creates incidents for employee issues and saves their time and effort.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Employee Incident Creation

Creates an incident for employee issues from Agentforce conversations, if they can't resolve the issue with knowledge articles or if no articles exist. This action automatically creates incidents for employee issues and saves their time and effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the AI Agents for Employees add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d25995e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25995e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d25995e64 d25995e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateIncidentForEmployee</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Incident For Employee</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>