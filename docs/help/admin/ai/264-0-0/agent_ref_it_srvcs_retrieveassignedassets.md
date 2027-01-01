---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5325203d62a094d45a2061800a3a58a22fb6468962090723e2e7c4d562b68d82
title: IT Service | Retrieve Assigned Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_retrieveassignedassets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_retrieveassignedassets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe6bb14789891e8f1d0bee6f24d655305d6b3e63b415f000d4e11dc96e770590
description: Identifies and associates hardware with an incident automatically when an employee reports an issue. This action writes a real-time lookup of assigned assets to ensure that tickets include accurate configuration data and accelerate the resolution process.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Retrieve Assigned Assets

Identifies and associates hardware with an incident automatically when an employee reports an issue. This action writes a real-time lookup of assigned assets to ensure that tickets include accurate configuration data and accelerate the resolution process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the AI Agents for Employees add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d21886e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21886e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d21886e64 d21886e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">RetrieveAssignedAssets</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Retrieve Assigned Assets</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>