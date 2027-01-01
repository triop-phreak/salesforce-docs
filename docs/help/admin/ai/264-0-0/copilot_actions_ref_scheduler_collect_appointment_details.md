---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86134fef00655903d2f3771dda69450cb9be842127d3b2831f4ac07de85a39e4
title: Scheduler | Collect Appointment Details for Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_scheduler_collect_appointment_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_scheduler_collect_appointment_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce4662331dd196d8981fdb75684e4dd3874a245d301ea126fe979494f5809691
description: Collects the details required to schedule a service appointment. For example, if the user wants to schedule an appointment, this action asks for ‌details such as the date, subagent, service resource, and so on.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Scheduler | Collect Appointment Details for Scheduler

Collects the details required to schedule a service appointment. For example, if the user wants to schedule an appointment, this action asks for ‌details such as the date, subagent, service resource, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d137789e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137789e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d137789e67 d137789e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CollectAppointmentDetailsForScheduler</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">collAppt</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- This action expects the names of appointment subagents, service territories, and service resources. It doesn't support IDs of these objects.