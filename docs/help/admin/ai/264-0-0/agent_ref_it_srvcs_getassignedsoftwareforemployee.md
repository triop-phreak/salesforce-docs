---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42826d3526c5fae3bd54d6686d4f20674e51f62edf373b2cb30546e7f07008cc
title: IT Service | Get Assigned Software For Employee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_getassignedsoftwareforemployee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getassignedsoftwareforemployee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5999f22a168e210cb31b333b66a6d117479cd9706a9c953dbab1bfa801ab4b71
description: Retrieves the list of software applications currently assigned to the logged-in user from Okta. The action uses the current user's email to look up their Okta profile and get the assigned app links.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Get Assigned Software For Employee

Retrieves the list of software applications currently assigned to the logged-in user from Okta. The action uses the current user's email to look up their Okta profile and get the assigned app links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the AI Agents for Employees add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d230613e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230613e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d230613e64 d230613e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAssignedSoftwareForEmployee</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Assigned Software For Employee</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>