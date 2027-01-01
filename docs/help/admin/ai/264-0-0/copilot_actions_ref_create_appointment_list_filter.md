---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c55e7f6b2df9760c97ce3adec314f91267669d5eab472ff185b8a6149eb1dd8
title: Field Service | Create Appointment List Filter for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_create_appointment_list_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_appointment_list_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6039aeb6f7bf767d955a8432739e17c1fbca20ec71351cfd08e6aa21365d1c2
description: "Creates a filter for the service appointment list in the dispatcher console. If a user triggers QueryRecords to retrieve service appointments with certain criteria and then asks to see the service appointments in the appointment list, the action creates a filter in the Appointment List containing the service appointments returned by Agentforce. This action is one of the actions provided by the Agentforce: Field Service Actions feature"
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Field Service | Create Appointment List Filter for Field Service

Creates a filter for the service appointment list in the dispatcher console. If a user triggers QueryRecords to retrieve service appointments with certain criteria and then asks to see the service appointments in the appointment list, the action creates a filter in the Appointment List containing the service appointments returned by Agentforce. This action is one of the actions provided by the Agentforce: Field Service Actions feature

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce or Einstein for Field Service or Industry add-on or included in Einstein 1 Edition or Agentforce 1 Edition for Field Service. Requires each user to have the Agentforce or Einstein for Field Service or Industry add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232497e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232497e70 ">To use Field Service Scheduling Summary and Create Filter actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232497e70 ">Access Subagents and Actions for Field Service </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d232497e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateApptListFilter</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.fs_einstein_setup_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein for Field Service</a></td></tr></tbody></table>

## Considerations and Limitations

See [Considerations and Limitations for Creating Appointment List Filters](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_dispatcher_create_filter_considerations.htm&language=en_US) .