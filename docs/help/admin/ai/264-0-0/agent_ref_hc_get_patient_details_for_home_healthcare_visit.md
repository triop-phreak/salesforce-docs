---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c78405efa399ca73841f7d27edee60f9ec923ba298d77a9b4778fd0da8d8916
title: Health | Get Patient Details for Home Healthcare Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_hc_get_patient_details_for_home_healthcare_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_patient_details_for_home_healthcare_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec2cd7b0c74b7941f26051af70d0fb5c1307189fcb6534b8b337a0bfb15560d
description: Gets the account, work types, clinical service requests, and contact point addresses details of the patient for whom the home healthcare visit is to be scheduled.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Health | Get Patient Details for Home Healthcare Visit

Gets the account, work types, clinical service requests, and contact point addresses details of the patient for whom the home healthcare visit is to be scheduled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Health add-on or included in Agentforce 1 Health Edition. Requires each user to have the Agentforce for Health add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60821e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60821e66 ">To execute actions for Home Health:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60821e66 ">
            <p>Context Service Runtime</p>
            <p>AND</p>
            <p>Data Cloud User</p>
            <p>AND</p>
            <p>Health Cloud Foundation</p>
            <p>AND</p>
            <p>Home Health Assistive Agent</p>
            <p>AND</p>
            <p>Manage Home Health</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Prompt Template User</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d60821e66 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;language=en_US&amp;type=5" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetPatientHhcDtl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">GetPatientHhcDtl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce.htm&amp;language=en_US&amp;type=5" target="_blank">Agentforce for Home Health</a></td></tr></tbody></table>