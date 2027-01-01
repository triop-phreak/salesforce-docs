---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd75544f634a92c6f6c80ae91bded851aa1f9ebdf8918285c48f6e94de08cf5d
title: IT Service | Get User Profile Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_getuserprofiledetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getuserprofiledetails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 158b120a32dc4110be149f5898bd856c1cd9b2718ec94ca90271d2b677f05f14
description: Retrieves employee profile details from the Employee Record based on the user context. The action returns authoritative information such as name, department or team, manager name, and location to support workflows that require user verification before proceeding with a task.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Get User Profile Details

Retrieves employee profile details from the Employee Record based on the user context. The action returns authoritative information such as name, department or team, manager name, and location to support workflows that require user verification before proceeding with a task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the AI Agents for Employees add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d112631e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112631e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d112631e64 d112631e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetUserProfileDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get User Profile Details</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>