---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65b49f2dcdb3d0829d5b82c08afcf94a62641ade64cc4da3b2029290a7d06290
title: Education Cloud | Get Institution Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_ec_get_institution_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_ec_get_institution_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c31daa33c71ab3f0d74e8037bf0f5e413100c9ac60c4e0fdee991b4a552b49f
description: Retrieves account records that match the institution names provided by the user.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | Get Institution Data

Retrieves account records that match the institution names provided by the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d94624e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94624e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94624e70 ">To use Education Cloud:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94624e73 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited
              Access</p>
            <p>OR</p>
            <p>Education Cloud for Experience Cloud
              User</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education Cloud - Guest Access</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94624e70 ">To use Agentforce:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d94624e73 ">Agentforce for Education Cloud</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d94624e70 d94624e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetInstitutionData</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>