---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df54fb0eb33ba773c57cadf9e8e33338b7123677e8e5fa20c1fe97cfd3a59bbd
title: Scheduler | Cancel Appointment For Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_scheduler_cancel_appointment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_scheduler_cancel_appointment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 298e721a37bbb82c7f1f930b872c4b7b7895e8809eaa878210b129b19a131580
description: Cancel the specified service appointments.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Scheduler | Cancel Appointment For Scheduler

Cancel the specified service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d229434e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d229434e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d229434e67 d229434e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CancelAppointmentForScheduler</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">CancelAppointment</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- Requires the service appointment IDs to cancel.
- Before calling this action, first call the List Appointments for Scheduler action.
- Verified users can only cancel their own appointments.