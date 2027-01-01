---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85d7346c926be870b789bc3105f4a1d2a14d0d2bb9dd5ba91a82ddda9120221c
title: Schedule Appointments from the Classic Dispatch Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_scheduling_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 125c0d7424f06683e42e8fd8bd61b593b0f8361eef247bbaa2e87e73465ce03b
description: You can schedule service appointments from the Field Service Classic Dispatch Console by using the mass schedule action or by dragging them onto the Gantt.
products:
  - Field Service
release: "264"
---
# Schedule Appointments from the Classic Dispatch Console

You can schedule service appointments from the Field Service Classic Dispatch Console by using the mass schedule action or by dragging them onto the Gantt.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

You can schedule an appointment from the Classic Dispatch Console in several ways, depending on what you’re doing and how much control you have. When you use any scheduling tool, scheduling considers the work rules defined in the scheduling policy. You can select any scheduling policy in the top-left dropdown list to help you find the best schedule.

## Drag an Appointment from the Appointment List or the Gantt

Schedule an unscheduled appointment by dragging it from the appointment list into any service resource’s row on the Gantt.

Reschedule a scheduled appointment by dragging it to a free time slot on the Gantt.

If the assignment causes a rule violation (for example, if the resource doesn’t possess the required skill), the appointment is marked with a yellow triangle. Hover over the appointment to view its details and rule violations.

Customize the drag settings from the Field Service Admin app.

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Dispatcher Console UI**.
3. In the Time intervals when dragging on Gantt field, enter the minutes segment. For example, if you enter 15, you can drag an appointment into slots starting at 0, 15, 30, and 45 minutes after the hour.
4. Save your changes.

## Schedule Appointments by Using the Scheduling Action

You can use the Schedule action in several ways.

- To schedule one or more appointments in the appointment list (mass schedule), select the appointments and click **Schedule** above the appointment list search field. The button doesn’t show Reschedule if you select an appointment that’s already scheduled. Appointments are scheduled or rescheduled in priority order. A progress bar appears in the bottom-right corner during the scheduling process. When scheduling is completed, click **View Service Appointments** to review the details.
- Click a service appointment in the appointment list to show a mini view of the appointment. At the bottom of the mini view, click **Schedule** or **Reschedule**. If no candidates are available, you can bypass the scheduling policy’s rules by dragging an appointment or by selecting a different scheduling policy.
- Right-click a service appointment on the Gantt and select **Reschedule** to find a better time for your appointment.
- Schedule an appointment directly from the Classic Dispatch Console map. First, pop out the map by clicking ![Popout icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_popout.png) on the Map tab, and then click an appointment icon (1) to show its details. Click **Schedule** (2) to schedule the appointment.
    
    ![Schedule from map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_map_schedule.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- When you’re using Enhanced Scheduling and Optimization, if sliding or reshuffling is enabled, you can schedule critical appointments even when the Gantt seems to be full. Depending on the [Sliding and Reshuffling option](https://help.salesforce.com/s/articleView?id=service.pfs_sliding_service_appointment.htm&type=5&language=en_US) selected in Field Service Settings, you can use the Schedule action on an appointment to slide scheduled appointments to the left (earlier) or right (later) and make room for a new appointment. If you select **Sliding and Reshuffling**, the Schedule action can also move preexisting appointments to other days or, if there’s no availability, to another resource to schedule the appointment. Also, if you select **Schedule over lower priority appointment** for an appointment, the Schedule action can drop a lower-priority appointment from the schedule.
- If a multiday service appointment has a defined arrival window, scheduling and rescheduling isn't supported.

#### See Also

- [Working in the Field Service Classic Dispatch Console Appointment List](https://help.salesforce.com/s/articleView?id=service.pfs_appointments_list.htm&release=264.0.0&type=5 "Use the service appointment list on the left side of the Field Service Classic Dispatch Console to filter, sort, and search appointments within the list. You can also perform actions on selected appointments.")
- [Schedule Appointments from the Record Feed](https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&release=264.0.0&type=5 "In Field Service, use the Book Appointment or Candidates Chatter actions to schedule and reschedule service appointments for work orders, work order line items, accounts, assets, leads, and opportunities, or from a service appointment itself. To reflect different visits, you can schedule one or more service appointments for a record.")
- [Set Up Sliding and Reshuffling for Scheduling and Appointment Booking](https://help.salesforce.com/s/articleView?id=service.pfs_sliding_service_appointment.htm&release=264.0.0&type=5 "Free up time for scheduling more appointments when using Field Service appointment booking and scheduling. With sliding, service appointments on the Gantt can move to an earlier or later time, within the resource’s availability for the same shift. By using reshuffling and sliding together, service appointments on the Gantt can also move to a different day or to a different resource. Reshuffling and sliding service appointments provide more time slot availability and faster SLA compliance and enable the scheduling of longer service appointments by reducing white spaces.")
- [Schedule Appointments by Using Priorities](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_priority.htm&release=264.0.0&type=5 "Prioritize appointments to schedule them even if your calendar is full. This way, you can schedule important appointments over less urgent ones. When you’re using Enhanced Scheduling and Optimization, and no time slot is available, appointments with lower or equal priorities can be unscheduled (dropped) and replaced by higher-priority appointments. When you’re not using Enhanced Scheduling and Optimization, and no time slot is available, lower-priority appointments can overlap with higher-priority appointments.")