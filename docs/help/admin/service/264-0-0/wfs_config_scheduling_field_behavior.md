---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1bb0e1ec3f204058021c9c6ed1e0dac37fae553fd1f03871a05e9b2f524f8ab
title: Configure Scheduling Behavior for Field Work in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_config_scheduling_field_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e4c73e74d4d39fe3940b85cf44cff230b0aa583442db2d6e9aae3a60cf9d619
description: Configure org-level defaults for how Workforce Scheduling schedules field appointments, such as due dates, status transitions, sliding, pinning, and travel time.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Configure Scheduling Behavior for Field Work in Workforce Scheduling

Configure org-level defaults for how Workforce Scheduling schedules field appointments, such as due dates, status transitions, sliding, pinning, and travel time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27715e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27715e67 ">To configure field scheduling and optimization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27715e67 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

Configure the org-level defaults from **Scheduling and Optimization Settings** in Setup, on the **Field Scheduling** tab.

## Set the Default Due Date for Auto-Created Service Appointments

Workforce Scheduling can create service appointments automatically, for example, when a Visit is created. Each Service Appointment needs a due date so the scheduling engine knows when to schedule it. Set the default offset in days from the Service Appointment’s Created Date, or take the offset from the associated Work Type.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Service Appointments section, under Auto-Created Service Appointments, enter a value for **Default due date for auto-created appointments (in days after their Created Date)**. The default is 7 days.
4. To use the Work Type’s due-date offset instead of the days value, turn on Due Date from Work Type. Each auto-created Service Appointment then inherits its due-date offset from its Work Type.
5. Save your changes.

Considerations:

- If Due Date from Work Type is on and the appointment has no Work Type, or the Work Type has no due-date offset, Workforce Scheduling falls back to the days value.

## Map Service Appointment Lifecycle Transitions to Statuses

As a service appointment moves through its lifecycle (creation, resource assignment, and resource notification), Workforce Scheduling updates its status. Map each appointment transition to the status value that shows on the Service Appointment.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Service Appointments section, under Service Appointment Status, select a status for each lifecycle transition. For example, select the **Scheduled** status for resource assignment and the **Dispatched** status for resource notification. The scheduling engine uses these statuses when deciding which Service appointments to slide, pin, or optimize.
    
    On Creation
    
    The status assigned when the Service Appointment is created.
    
    On Resource Assignment
    
    The status assigned when a resource is assigned.
    
    On Resource Notification
    
    The status assigned when the assigned resource is notified.
    
    On Cancellation
    
    The status assigned when the Service appointment is canceled.
4. Save your changes.

Considerations:

- Confirm the mapped statuses match your Service Appointment Status picklist. If a status is missing, add it to the picklist first from the Service Appointment object in Setup.
- Unscheduling an appointment forces its status back to None, regardless of the mapping.

## Set the Default Operating Hours for the Field Scheduling Flow

Operating hours define when your team is available to work and the time slots customers can schedule.

Select the default operating hours used to generate time slots when scheduling appointments from the field scheduling flow or [Appointment Booking API](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Workforce-Scheduling-Resources).

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Scheduling section, under Default Operating Hours, select the default from the operating hours defined in your org (for example, Standard Operating Hours, Extended Service Hours, 24/7 Support, or Weekend Service Hours).
4. Save your changes.

## Enable Appointment Sliding

Sliding frees up time on the Gantt so the scheduling engine can fit more appointments into the same shift. When sliding is on, Service Appointments can move earlier or later within the assigned resource’s availability, opening free time slots, accommodating longer appointments, and improving SLA compliance by reducing gaps in the schedule.

When sliding is on, Workforce Scheduling shifts nearby appointments automatically, for example, when an earlier appointment finishes late or when a user schedules a new higher-priority appointment. When sliding is off, Service Appointment start times stay fixed until a user moves them manually.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Scheduling section, turn on Appointment Sliding.
4. Save your changes.

Considerations:

- The scheduling engine considers Service Appointment priorities when sliding so it can fit critical appointments onto a full Gantt. If sliding can’t find an available slot, Service Appointments with lower or equal priority can drop from the schedule, unless they’re in a pinned status. See [Schedule Appointments by Using Priorities](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_using_priorities.htm&release=264.0.0&type=5 "Assign priorities to service appointments so urgent work is scheduled first, even if no time slot is available. Workforce Scheduling drops lower- or equal-priority appointments to make room when the schedule is full.").
- Sliding applies to scheduling actions only, not optimization. The scheduling engine slides existing Service Appointments to make room when a user runs the Schedule New Appointment or Change Time Slot action. It doesn’t move Service Appointments in pinned statuses. See [Pin Appointments by Status](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_behavior.htm&release=264.0.0&type=5 "Pinned Service Appointments can’t be rescheduled by the Schedule action, the scheduling flow, or the Schedule and Appointment Booking APIs. Use pin criteria to protect appointments that are in flight or already committed to a customer.").
- Service appointment sliding doesn’t violate any scheduling rules.
- Sliding doesn’t move Service Appointments between resources.
- Sliding doesn’t unschedule Service Appointments.
- Sliding moves Service Appointments earlier or later within the same shift, and can move an appointment from before a lunch break to after it. Sliding doesn’t change the appointment order, reassign resources, or unschedule appointments in the shift.
- For sliding to run, users must have sharing access to all scheduled Service Appointments in the service territory where scheduling is requested.

## Pin Appointments by Status

Pinned Service Appointments can’t be rescheduled by the Schedule action, the scheduling flow, or the Schedule and Appointment Booking APIs. Use pin criteria to protect appointments that are in flight or already committed to a customer.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Scheduling section, under Pin Criteria, select which appointment statuses to pin, such as **Dispatched**, **In Progress**, or **Completed**.
4. Save your changes.

Considerations:

- Appointments in unselected statuses (such as Scheduled or None) can move as needed.
- The pin criteria you set here apply to scheduling actions. To pin appointments during optimization runs, set pin criteria in the Optimization section.

## Set Travel Speed and Travel Time Buffer

The scheduling engine uses a default travel speed to estimate drive time when detailed map data isn’t available for a route segment. It then adds a travel time buffer to account for additional travel-related activities such as parking, unloading, or handoff on either end of a trip.

With a [travel time buffer](https://help.salesforce.com/s/articleView?id=service.wfs_travel_time_buffers.htm&release=264.0.0&type=5 "Add a buffer to travel time to account for additional travel-related activities such as parking, security checks, on-site navigation to better schedule your workforce. Configure travel time buffers at the org, service territory, or individual service appointment level to improve the precision of your scheduling operations. Travel time buffers are relevant to field work only."), you can systematically add extra time to the travel duration calculated for each service appointment to better schedule your workforce.

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**. Under **Scheduling and Optimization**, select **Scheduling and Optimization Settings**.
2. Select the **Field Scheduling** tab.
3. In the Scheduling section, set the **Travel Speed Unit** used for drive-time estimates to **Miles per hour (mph)** or **Kilometers per hour (kph)**.
4. Enter a **Default Travel Speed**. This is the default speed used for route segments without map data.
5. For **Travel Time Buffer**, enter a whole number of minutes (0–120).
6. Save your changes.

Considerations:

- The engine doesn’t add the buffer when the calculated travel time is zero, for example, consecutive Service Appointments at the same site. The buffer doesn’t apply to resource absences, lunch breaks, or return-to-home travel.
- The travel time buffer applies to every appointment scheduled by Workforce Scheduling. The engine adds the buffer to each drive segment, so end-to-end travel reflects both the mapped estimate and the buffer.

#### See Also

- [Configure Workforce Scheduling Travel Time Buffers](https://help.salesforce.com/s/articleView?id=service.wfs_travel_time_buffers.htm&release=264.0.0&type=5 "Add a buffer to travel time to account for additional travel-related activities such as parking, security checks, on-site navigation to better schedule your workforce. Configure travel time buffers at the org, service territory, or individual service appointment level to improve the precision of your scheduling operations. Travel time buffers are relevant to field work only.")
- [Configure Optimization for Field Work in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_config_scheduling_field_opt.htm&release=264.0.0&type=5 "Configure org-level defaults for field-work optimization, including pin criteria and commit mode for global, in-day, and resource schedule optimization runs. Optimization is relevant to field appointments only.")