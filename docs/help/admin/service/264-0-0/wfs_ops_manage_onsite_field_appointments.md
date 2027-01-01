---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea5103c0d5290af396718cf22d73a1f0fc5c93c6600db7e89c6076161dc361c
title: Manage On-Site and Field Appointments in the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_manage_onsite_field_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c56651f19eec5fedfe1be3bb79adec9228c4be2ef806c8444cd59a6e5c0f19b
description: Schedule, reschedule, and unschedule appointments, and match each one to the best resource and time, in the Operations Console, for Workforce Scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Manage On-Site and Field Appointments in the Operations Console

Schedule, reschedule, and unschedule appointments, and match each one to the best resource and time, in the Operations Console, for Workforce Scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The available actions depend on whether the appointment is on-site or field.

![The Operations Console with a Gantt of resource schedules, a map, and the appointments list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_ops_console_black_border.png)

Use the Operations Console to handle the following tasks:

- [Schedule appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Schedule field appointments from the appointment list.") automatically or by dragging them on the Gantt.
- [Reschedule appointments automatically](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Automatically move scheduled appointments and visits to a different time slot or resource.") when they're canceled, run late, or change.
- [Drag appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Drag and drop appointments to manually schedule or reschedule them.") to manually schedule or reschedule them.
- [Find the best time slot](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Get a list of the best alternative time slots to reschedule a scheduled appointment.") for appointments.
- [Unschedule appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Unschedule appointments to remove the assigned service resource and scheduled time.") for rescheduling later.
- [Find the best candidate](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Get a list of the best available time slots and resources to schedule or reschedule appointments and visits.") for an appointment.
- [Pin appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.") to keep them from moving.
- [Change an appointment's status](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Change the status of on-site and field appointments to reflect the current state of the work.") as work progresses.
- [Show appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Locate a record on the map or the Gantt without searching for it.") on the map or Gantt to see where they fit.

A field appointment can be either a visit or a service appointment. An on-site appointment can be either an interaction or a service appointment, including lobby appointments and walk-ins. On-site appointments can also be group appointments, with multiple attendees, or multi-resource appointments, with multiple assigned resources.

This table shows which actions are available for each appointment type:

  
| Action | Field Appointments and Visits | On-Site Appointments, Interactions, and Walk-Ins |
| --- | --- | --- |
| Schedule | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![red crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_crossmark.png) |
| Reschedule | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![red crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_crossmark.png) |
| Drag | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) |
| Find a Slot | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) |
| Unschedule | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) |
| Find Candidates | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![red crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_crossmark.png) |
| Pin or Unpin | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![red crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_crossmark.png) |
| Show on Map | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![red crossmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_crossmark.png) |
| Show on Gantt | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) |
| Change Status | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) | ![green checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_checkmark.png) |

## Schedule Field Appointments

Schedule field appointments from the appointment list.

Scheduling chooses the best resource for the appointment and schedules it based on the scheduling policy that appears on the Gantt.

Schedule an appointment in one of these ways:

- Select the checkbox next to the appointment you want to schedule, and then select **Schedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Schedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note **Schedule** isn't available for pinned appointments. It's also unavailable if your admin set a status, such as In Progress, that prevents appointments from being moved.

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Reschedule Field Appointments Automatically

Automatically move scheduled appointments and visits to a different time slot or resource.

The appointment stays active and its status doesn't change. The **Reschedule** action uses automatic scheduling, which reassigns the appointment based on the scheduling policy selected on the Gantt. See [Schedule, Reschedule, and Unschedule Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_reshedule_unschedule.htm&release=264.0.0&type=5 "Workforce Scheduling offers multiple ways to assign, adjust, and remove appointments from the Operations Console, record pages, and scheduling flows.").

Reschedule an appointment in one of these ways:

- Select the checkbox next to the appointment in the service appointment list, and then select **Reschedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Reschedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note **Reschedule** isn't available for pinned appointments. It's also unavailable if your admin set a status, such as In Progress, that prevents appointments from being moved.

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Drag Appointments to Manually Schedule or Reschedule

Drag and drop appointments to manually schedule or reschedule them.

You can drag appointments to manually schedule or reschedule them. When you drag and drop an appointment onto the Gantt, it can overlap other activities, such as appointments, breaks, resource absences, and travel times. The Gantt displays all overlapping activities.

- To manually schedule an unscheduled appointment, hover over the area between the checkbox and the appointment number and drag the appointment onto the Gantt.
- To manually reschedule a field or on-site appointment, locate it on the Gantt and drag it to a new time slot or resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note If you drop an appointment where it breaks a scheduling rule, the rule violation icon ![Rule violation icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_rule_violation_icon.png) appears on the appointment.

You can't drag a pinned appointment.

![The All Service Appointments list with a hand cursor in the area between the checkbox and the appointment number](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_drag_appointment1.png)

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Find a Slot for an Appointment

Get a list of the best alternative time slots to reschedule a scheduled appointment.

To understand how Salesforce selects the time slots, see [Unified Appointment Scheduling Flows](https://help.salesforce.com/s/articleView?id=service.wfs_unified_scheduling_flows.htm&release=264.0.0&type=5 "Learn how Workforce Scheduling supports both on-site and field appointments in a single unified scheduling flow.").

1. Open the list of slots in one of these ways:
    - Select the checkbox next to the appointment in the appointment list, and then select **Find a Slot** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
    - Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Find a Slot** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
2. From the window, select one of the available time slots.
3. If you don't see any slots, expand the time range by selecting the earliest time the appointment can take place and the due date, and then click **Apply**.
    
    You can also change the default scheduling policy.
    
    A list of time slots appears.
4. Select a slot and click **Confirm & Rebook** to reschedule the appointment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note **Find a Slot** isn't available for pinned appointments. It's also unavailable if your admin set a status, such as In Progress, that prevents appointments from being moved.

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Unschedule Appointments

Unschedule appointments to remove the assigned service resource and scheduled time.

The appointment can be rescheduled later. Use **Unschedule** when the appointment still needs to take place. Otherwise, change the status to Canceled.

Unschedule an appointment in one of these ways:

- Select the checkbox next to the appointment in the appointment list, and then select **Unschedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Unschedule** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).

The status of an unscheduled appointment is based on your org's default status configuration for the status category. Contact your admin to confirm which statuses apply.

**Unschedule** isn't available for pinned appointments.

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Find Candidates for Field Appointments

Get a list of the best available time slots and resources to schedule or reschedule appointments and visits.

1. Open the list of candidates in one of these ways:
    - Select the checkbox next to the appointment in the service appointment list, and then select **Find Candidates**.
    - Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Find Candidates**.
2. Review the list of resources and time slots.
    
    The first option is the best option, based on your org's scheduling policy and the available resources.
3. Select an option from the list, and then click **Schedule** or **Reschedule**.
    
    The appointment is scheduled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note **Find Candidates** isn't available for pinned appointments. It's also unavailable if your admin set a status, such as In Progress, that prevents appointments from being moved.

See [Pin Field Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.").

## Pin Field Appointments

Pin field appointments and visits in place so that optimization and rescheduling processes don't move them.

For example, if an appointment violates a rule but you still want to keep it where it is, use **Pin** to prevent it from being moved. Pinned appointments remain fixed in their current time slot and resource assignment. You can't drag them or use any of these actions on them: Schedule, Reschedule, Unschedule, Find a Slot, or Find Candidates.

Pin an appointment in one of these ways:

- Select the checkbox next to the appointment in the appointment list, and then select **Pin** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Pin** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).

#### See Also

- [Configure Scheduling Behavior for Field Work in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_behavior.htm&release=264.0.0&type=5 "Configure org-level defaults for how Workforce Scheduling schedules field appointments, such as due dates, status transitions, sliding, pinning, and travel time.")

## Change an Appointment's Status

Change the status of on-site and field appointments to reflect the current state of the work.

1. Open the status options in one of these ways:
    - Select the checkbox next to the appointment in the appointment list, and then select **Change Status**.
    - Hover over the appointment in the appointment list, on the Gantt, or on the map, and then select **Change Status**.
2. Select a status from the menu.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Canceling an appointment removes it from the Gantt, frees the resource's time, and sets the status to **Canceled**.

## Show Appointments on the Map and Gantt

Locate a record on the map or the Gantt without searching for it.

**Show on Map** is available for field appointments and visits. **Show on Gantt** is available for field appointments, visits, on-site appointments, and interactions. You can locate a record on the Gantt from the list or the map.

Locate an appointment in one of these ways:

- Select the checkbox next to the appointment in the service appointment list, and then select **Show on Map** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment on the Gantt, and then select **Show on Map** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).
- Hover over the appointment on the map, and then select **Show on Gantt** from the actions menu ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_action_menu2.png).