---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe77e3bc73a9f2bc9e390b2aeea4dd55fc21cd421cd2a86dec5acdb56d57b10
title: Activity Tracker in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_activity_tracker.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_activity_tracker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb4084aaf9dff5902c8bf09e2547e676196990f2b17365d1acca23dbcbe89899
description: The Activity Tracker gives dispatchers a centralized, real-time view of all scheduling and optimization processes running in the Scheduling Console, so they can stay informed and in control while continuing their dispatching work.
products:
  - Field Service
release: "264"
---
# Activity Tracker in the Scheduling Console

The Activity Tracker gives dispatchers a centralized, real-time view of all scheduling and optimization processes running in the Scheduling Console, so they can stay informed and in control while continuing their dispatching work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The Activity Tracker is a docked panel that opens automatically at the bottom-right corner of the Scheduling Console when you initiate a scheduling or optimization process. It gives you continuous visibility into scheduling and optimization processes that run in the background without losing Gantt context. It updates in real time, lets you cancel processes mid-run if needed, and provides detailed metrics on how each run affected your schedule and service appointments.

The Activity Tracker tracks the progress of these process types:

- Schedule and Reschedule (single or multiple service appointments)
- Resource Schedule Optimization
- In-Day Optimization
- Global Optimization

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Canceling a scheduling or rescheduling process stops future appointments from being processed. Appointments already scheduled or rescheduled before cancellation aren't changed. Canceling an optimization process rolls back all changes and returns the schedule to its state before the run.

The Activity Tracker header shows the number of processes that are currently running or have been completed (1). Use the icons in the header to minimize or close the tracker (2).

![Activity Tracker header showing the number of processes and the minimize and close controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_activity_tracker_header.png)

You can also open and close the Activity Tracker from the **Activity Tracker** button in the Scheduling Console header. When other dispatchers initiate a process within the same service territory, or when you close the Activity Tracker while a process is running, a blue dot appears on the button to indicate that processes are running and available for display (1).

![Scheduling Console header showing the Activity Tracker button with a blue dot indication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_activity_tracker_button.png)

How long optimization processes remain visible in the Activity Tracker depends on the process type.

- Optimization processes (Resource Schedule Optimization, Global Optimization, and In-Day Optimization) are saved for 24 hours.
- Scheduling and rescheduling processes are cleared when you refresh the browser.

The Activity Tracker shows the process name, its current status, who initiated it, and a timestamp for each Activity Tracker entry (1).

![Activity Tracker showing entry details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_activity_tracker_entry_details.png)

When a process completes, these actions may be available on the entry depending on the process type:

- **Show Results**: Opens a side panel with the results of the process. Available for scheduling and rescheduling of multiple service appointments, Resource Schedule Optimization, In-Day Optimization, and Global Optimization.
- **Show on Gantt**: Navigates directly to the scheduled service appointment on the Gantt. Available for single service appointment scheduling and rescheduling.
- **Try Again**: Reruns a canceled or interrupted optimization process. Available for Resource Schedule Optimization, In-Day Optimization, and Global Optimization.
- **Show Optimization Request ID**: Opens the Optimization Request record for a failed optimization process. Available for Resource Schedule Optimization, In-Day Optimization, and Global Optimization.

#### See Also

- [Optimization in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_optimization_parent.htm&language=en_US)
- [Actions in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_actions.htm&language=en_US)