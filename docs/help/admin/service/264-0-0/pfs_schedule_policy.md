---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c632dd4e5399fe7cc0049b7d0b2712baec8d9c309612ea677a39693bb27da4b
title: Manage Field Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_schedule_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_schedule_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b527b634e3387f238481e1e8c39cd8f8a2b62c7aea600842bafeb36a607f2a3b
description: Create, schedule, reschedule, and unschedule service appointments. Fix overlaps, group nearby appointments, and fill schedule gaps.
products:
  - Field Service
release: "264"
---
# Manage Field Service Appointments

Create, schedule, reschedule, and unschedule service appointments. Fix overlaps, group nearby appointments, and fill schedule gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Customize the Service Appointment Workflow](https://help.salesforce.com/s/articleView?id=service.pfs_lifecycle.htm&release=264.0.0&type=5)**  
    The Field Service service appointment workflow shows the sequence of stages that a service appointment passes through. It starts when the appointment is created and ends when it reaches its final status.
- **[Create Service Appointments for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_appointments.htm&release=264.0.0&type=5)**  
    Service appointments represent field service visits to customers. While work orders describe the work to be performed. You can have multiple service appointments (visits) per work order, depending on the nature of the job. For example, if a customer orders the installation of multiple devices, each visit is a separate service appointment. The service appointment provides the scheduling and assignment details.
- **[Schedule Service Appointments for Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_appointments.htm&release=264.0.0&type=5)**  
    You can schedule service appointments in several ways. For example, a call center rep can use the Book Appointment or Candidate scheduling actions from the record feed, or Auto Schedule from the appointment itself. A dispatcher can manually drag an appointment from the Appointment List or the Gantt to schedule it, or use the Schedule action, which automatically schedules an appointment based on the scheduling policy. You can also create scheduling dependencies between service appointments to organize larger jobs, or schedule an appointment by manually updating its status.
- **[Unschedule Service Appointments in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_unscheduling.htm&release=264.0.0&type=5)**  
    Unschedule service appointments from the Classic Dispatch Console or a service appointment record.
- **[Reschedule Service Appointments in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_rescheduling.htm&release=264.0.0&type=5)**  
    Reschedule service appointments manually or let Field Service do it for you. Review the use cases to gain a better understanding of how the tools differ and which tool best suits your needs.
- **[Reshuffle Service Appointments in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_reshuffling.htm&release=264.0.0&type=5)**  
    Fit a service appointment into a full schedule by reshuffling appointments and scheduling higher priority appointments over appointments with a lower priority. Service appointments can move to a time slot within the same shift, to a different shift, or even to a different resource.
- **[Fix Field Service Scheduling Overlaps](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps.htm&release=264.0.0&type=5)**  
    Fix overlaps that dispatchers made in the Gantt to reschedule appointments that overlap with other appointments or absences. Dispatchers can fix overlaps directly from the Gantt for each resource that has overlaps. You can fix overlaps automatically by enabling the feature in the Field Service Admin app. The Fix Overlaps feature from the Gantt isn’t available when using Enhanced Scheduling and Optimization. Automatically fixing overlaps isn’t available when Scheduling recipes are used.
- **[Set Up Field Service Appointment Bundling](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling.htm&release=264.0.0&type=5)**  
    Group short appointments at nearby or same-site locations to create a bundle. After bundling is set up, you can automate the creation and update of bundles, or dispatchers can manually bundle appointments.
- **[Group Nearby Field Service Appointments](https://help.salesforce.com/s/articleView?id=service.pfs_group_appointments.htm&release=264.0.0&type=5)**  
    One way to minimize travel time or gaps between appointments in Field Service is to use the Group Nearby Appointments action on a service appointment. This feature unschedules appointments scheduled for later that day and replaces them with appointments that are close in location to the source appointment. The Group Nearby Appointments feature isn’t available when using Enhanced Scheduling and Optimization.
- **[Fill Schedule Gaps in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_fill_schedule.htm&release=264.0.0&type=5)**  
    Field Service provides many tools to fill gaps in a service resource’s schedule. One such tool is the Fill-In Schedule feature, which feature creates a list of appointments for a mobile worker and finds the optimal schedule.
- **[Customize Field Service Appointment Chatter Settings](https://help.salesforce.com/s/articleView?id=service.fs_appointment_chatter_settings.htm&release=264.0.0&type=5)**  
    In Field Service, control whether custom Gantt Chatter posts, dispatch posts, and emergency posts are shared on service appointments or on service appointment parent records.
- **[Monitor Scheduling History in Field Service with Service Appointment Lifecycle](https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle.htm&release=264.0.0&type=5)**  
    Keep track of changes made to service appointments with Service Appointment Lifecycle. This makes it easy to see what happened to an appointment and to quickly resolve any related issues.

#### See Also

- [Customize Appointment Booking Settings](https://help.salesforce.com/s/articleView?id=service.pfs_global_actions.htm&release=264.0.0&type=5 "Users can schedule service appointments for a work order, work order line item, or other record by using the Book Appointment Chatter action. Customize this scheduling experience from the Field Service Admin app.")