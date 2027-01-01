---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e62616e96a74877574ba69ebd85d9df998ae3744771e579da658df7833455b8
title: Health | Get Scheduling Details for Home Healthcare Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_hc_get_scheduling_details_for_home_healthcare_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_scheduling_details_for_home_healthcare_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07b33e07b8e3e13237568c2b6191770d7e87b31859aa15f1af1629025075c1fc
description: Gets the work types, service territories, scheduling policies, operating hours, time slots, and skills available in an org for scheduling a home healthcare visit.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Health | Get Scheduling Details for Home Healthcare Visit

Gets the work types, service territories, scheduling policies, operating hours, time slots, and skills available in an org for scheduling a home healthcare visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Health add-on or included in Agentforce 1 Health Edition. Requires each user to have the Agentforce for Health add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123594e66">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123594e66 ">To execute actions for Home Health:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123594e66 ">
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
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d123594e66 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;language=en_US&amp;type=5" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetHomeVisitSchdDtl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">GetHomeVisitSchdDtl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce.htm&amp;language=en_US&amp;type=5" target="_blank">Agentforce for Home Health</a></td></tr></tbody></table>