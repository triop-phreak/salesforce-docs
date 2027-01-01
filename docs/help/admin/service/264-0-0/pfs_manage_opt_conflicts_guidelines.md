---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a89a5d05583dbeba1c05e6a9a84d88c5b84ab6b80cfa7a83e20cc23bf316b9e
title: Guidelines for Using the Scheduling Policy Commit Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_manage_opt_conflicts_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_manage_opt_conflicts_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 838519659e4ac876fe9cde2f644fd857e078d88b7e64fe70bbd85d094d79952b
description: Define what happens when a dispatcher or scheduling operation makes a change to the schedule that conflicts with an ongoing optimization process.
products:
  - Field Service
release: "264"
---
# Guidelines for Using the Scheduling Policy Commit Mode

Define what happens when a dispatcher or scheduling operation makes a change to the schedule that conflicts with an ongoing optimization process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Various conflicts can occur in the schedule during an optimization run. For example, while optimization is running, a dispatcher pins a service appointment, a customer cancels an appointment at the last minute, or an emergency service appointment is created and scheduled automatically. These actions can result in discrepancies between the schedule at the start of optimization and the schedule upon completion. If a scheduling change during optimization creates scheduling conflicts, you can commit the optimization recommendations despite the conflicts or roll back to the original schedule without making any changes.

- Always Commit (default for Salesforce orgs created before Summer ’23): If a user tries to make a potentially conflicting change to the schedule while optimization is in progress, a message is shown to warn the user that their change can conflict with the optimization results, but lets them opt to save the change. If the conflicting change is made by automation or a user outside of the Classic Dispatch Console, no message is shown.
- Rollback (default for Salesforce orgs created from Summer ’23): If a potentially conflicting change is made to the schedule for the dates being optimized—with a buffer day before and after—don’t complete the optimization. This choice is a conservative scheduling option that helps you avoid possible conflicts. For example, if you begin a scheduled job to optimize from April 2 to April 5, changes made to the April 1 to April 6 schedule cause the optimization to be rolled back. Changes include creating and deleting resource absences and service appointments, any resource absence updates, and updates to the service appointment assigned resource, Scheduled Start or Scheduled End.

The default when you’re using Enhanced Scheduling and Optimization is Rollback, but consider selecting Always Commit during global optimization. Rollback is recommended with in-day optimization schedule policies due to a high chance of conflicts. During night-optimization, where conflicts are limited, consider selecting Always Commit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note In rare cases, a service appointment can incorrectly have two assigned resources even if the scheduling policy is set to Rollback. This can occur if a dispatcher manually assigns a service appointment on the Gantt at the exact same time an optimization request is about to commit its results. The rollback check (which looks for Gantt changes) can finish right before the manual drag-and-drop action completes. Because the check detects no change at that moment, the rollback isn't triggered, and the optimization results are committed, resulting in the duplicate assignment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Optimization updates the Service Appointment and its related Assigned Resource as separate operations within the same request. Because these updates aren't all-or-none, a failure during the Assigned Resource operation doesn't roll back changes already saved to the Service Appointment. As a result, a service appointment can display updated Scheduled Start and Scheduled End times, but retain an incorrect status or lack an assigned resource. Optimization doesn't update the appointment Status field directly. Status updates occur only when an assigned resource record is created or deleted. If the assigned resource operation fails, the status remains unchanged (for example, the status stays as None despite the appointment having scheduled times). Optimization records an error on the Optimization Request when an assigned resource update fails. A common cause of this error is standard concurrent access (a locked record) or custom logic on the Assigned Resource object, such as a validation rule, record-triggered flow, or Apex trigger, which prevents the assignment record from being created, updated, or deleted. To resolve this issue: Open the affected Optimization Request record and review the error message details. Check the active validation rules, flows, and Apex triggers on the Assigned Resource object for conditions that block record operations. Manually update or correct the affected Service Appointment records, and rerun optimization if necessary.

Here are examples of potentially conflicting schedule changes and what happens depending on the selected Commit Mode.

  
| Scenario | Always Commit | Rollback |
| --- | --- | --- |
| The dispatcher pins a service appointment while an optimization request is running (the Pinned checkbox on the service appointment is selected). | The pinned service appointment remains in its place. An overlap can occur with another service appointment if optimization had planned to move the pinned appointment to schedule another job in place of it. | The pinned service appointment remains in its place. An overlap can occur with another service appointment. |
| The status of a service appointment is updated. | The schedule is updated. The service appointment can move to another time and resource as per the optimization results. The status remains unchanged from the latest update. | The optimization result is committed. |
| A service appointment is created and scheduled. | The schedule is updated as per the optimization results. An overlap can occur with another service appointment. | No changes are made to the schedule. |
| The dispatcher schedules an appointment that is currently unscheduled. | During optimization, the optimization run overrides the dispatcher's decision and assigns the appointment to the service resource suggested by the engine (commits the recommended solution). | No changes are made to the schedule. |
| A scheduled service appointment is canceled. | If a scheduled service appointment is canceled during an optimization run, the service appointment remains canceled and doesn't appear on the Gantt. | No changes are made to the schedule. |
| A scheduled service appointment is unscheduled. | The schedule is updated as per the optimization results. | No changes are made to the schedule. |
| Optimization tries to schedule a service appointment and the unscheduled appointment is canceled. | Scheduled Start and Scheduled End times are added to the service appointment. No assigned resource is added to the service appointment. | No changes are made to the schedule. |
| A resource absence is created within the optimization horizon. | The schedule is updated as per the optimization results. An overlap can occur with another service appointment. | No changes are made to the schedule. |
| A resource absence is updated within the optimization horizon. | The schedule is updated as per the optimization results. An overlap can occur with another service appointment. | No changes are made to the schedule. |
| A resource absence is deleted within the optimization horizon. | The schedule is updated as per the optimization results. | No changes are made to the schedule. |
| A scheduled service appointment is rescheduled to another time (the Scheduled Start Time or Scheduled End time, or both, is updated). | The service appointment moves to another time or service resource, or both, as per the optimization results. | No changes are made to the schedule. |
| A scheduled service appointment is rescheduled to another service resource (Assigned Resource is updated). | The service appointment moves to another time or service resource, or both, as per the optimization results. | No changes are made to the schedule. |
| The Arrival Window Start time of a service appointment or Arrival Window End time, or both, is updated. | The service appointment moves to another time or service resource, or both, as per the optimization results. | No changes are made to the schedule. |

#### See Also

- [Get Ready for Field Service Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_customization.htm&release=264.0.0&type=5 "Define your service appointment lifecycle, configure appointment booking settings, and get to know your Field Service scheduling policies, optimization settings, and sharing settings.")
- [Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&release=264.0.0&type=5 "Scheduling policies in Salesforce Field Service define the rules and objectives (scheduling priorities) for assigning work to service resources. These policies optimize resource allocation by considering factors such as resource skills, job proximity, and urgency, to make sure the right person is assigned to the right job efficiently. By considering scheduling preferences such as minimizing travel time, scheduling as early as possible, and prioritizing preferred resources, scheduling policies improve operational efficiency and customer satisfaction.")