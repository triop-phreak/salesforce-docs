---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a693f5770bda88178b295eb105c0888abea931246de3d844190349076cd51ac6
title: Features of the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4508b569265ae47838c36ca24aa86aac6d4a255ad0caeb7dbcd9bd39632b79f8
description: Learn how the Scheduling Console works in Field Service and Operations.
products:
  - Field Service
release: "264"
---
# Features of the Scheduling Console

Learn how the Scheduling Console works in Field Service and Operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Enhanced Live Updates

The [Enhanced Live Updates](https://help.salesforce.com/s/articleView?id=service.pfs_gantt_live_update_parent_topic.htm&type=5&language=en_US) push mechanism keeps the Scheduling Console consistently live and up-to-date. This validates real-time accuracy, reduces unnecessary refreshes, and ensures stable performance during high-volume operations. This feature is enabled by default.

## Scheduling Console Header

The Scheduling Console header is where you can select a scheduling policy, create resource absences, optimize your schedule, open the Activity Tracker, show the map, and define the Gantt and appointment list settings.

![Scheduling Console header showing controls for the map, resource absences, optimization, Activity Tracker, scheduling policy, and settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_header.png)

In the header, you can:

- Open the Gantt and appointment list settings (1).
- Open the map (2).
- Open the Activity Tracker (3).
- Create a resource absence (4).
- Select a scheduling policy (5).
- Optimize your schedule (6).

## Resizable Separators

Resizable separators between the Gantt, the service appointment list, and the map let dispatchers adjust the size of each area to fit their workflow. Drag a separator to give more room to the area you're focused on.

Your separator positions are sticky. When you adjust a separator, the console remembers the position and applies it the next time you open the Scheduling Console, so you don't have to set up your layout again.

## Resource Absences

Create resource absences on the Gantt for service resources to indicate when a resource is unavailable to work.

To help dispatchers maintain focus, admins can customize the fields shown in the Create Resource Absence side panel from the Resource Absence page layout in Setup.

![Create Resource Absence side panel showing fields for service resource, date range, description, and absence type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_resource_absences.png)

- Under **Create**, select **Resource Absence** (1). The **Create Absence** action is also available from the service resource popover when hovering over a resource in the service resource list or from the action bar when selecting a resource from the list.
- Enter the service resource name, the absence date range, a description, and absence type (2).

## Gantt Configuration

The Gantt contains the resource list on the left and the schedule view on the right. When you open the map, it appears on the right side of the Gantt.

From the Gantt header, you can adjust the Gantt resolution, jump to a specific date, or go back to the current date. You can also search, sort, and filter the service resources shown on the Gantt.

![Gantt header showing controls for Gantt resolution and date navigation, and search, sort, and filter controls for service resources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_configure_gantt.png)

- Select the Gantt resolution (1). See [Switch Between Gantt Resolutions](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_work_environment.htm&release=264.0.0&type=5 "Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.").
- Use the search bar to search for service resources (2). You can only search by resource name. Use a comma to search for multiple service resources.
- Sort the service resources list by resource name, resource type, or resource utilization (3).
- Filter the service resources list by resource type or skills (4). See [Filter the Gantt and Resources List](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_work_environment.htm&release=264.0.0&type=5 "Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Background colors [applied to shifts](https://help.salesforce.com/s/articleView?id=service.fs_shift_background_color.htm&type=5&language=en_US) are shown on the Gantt to help dispatchers distinguish between different shift types.

## Service Resource Utilization

See how busy each service resource is at a glance with real-time utilization percentages displayed directly on service resource tiles. When a customer requires immediate service or a schedule is disrupted, you can quickly identify who is available, balance workloads, and maintain service quality. The utilization percentage updates automatically as appointments are scheduled, rescheduled, or canceled.

The percentage appears on the resource tile with the label {percentage}% Booked. If the resource has no working hours in the selected date range, the percentage is hidden. While availability data is loading, the tile shows a loading indicator instead.

Service resource utilization is the percentage of a resource's working hours occupied by scheduled work, travel, and resource absences, including breaks. It's calculated as follows:

Resource Utilization % = \[(Scheduled Work Time + Scheduled Travel Time + Absence Hours) ÷ Working Hours\] × 100

The percentage is rounded to the nearest whole number and can exceed 100%.

 
| Term | Description |
| --- | --- |
| Scheduled Work Time | Total duration of assigned service appointments within the selected date range, excluding travel time. For a multiday appointment, only its work windows within the date range count — non-working time such as nights, weekends, and lunch is excluded. |
| Scheduled Travel Time | Total estimated travel time between service appointments within the selected date range, including travel to and from the resource's home. A home travel time allowance, if configured, can reduce this time. |
| Absence Hours | Total hours of resource absences of type Non-Availability and Break that overlap the selected date range, including time outside the resource's shift. Absences that you're creating but haven't been saved yet aren't included. |
| Working Hours | Total working hours within the selected date range, including normal hours and overtime hours. Absences and breaks aren’t subtracted from this total. |

To see how a resource's time is distributed, hover over the utilization percentage on the resource tile within the service resource list. A breakdown popover appears showing time allocated to work, travel, breaks, and absences, along with remaining available time (1).

![Popover showing a percentage breakdown of a service resource’s utilization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_resource_utilization.png)

The utilization breakdown reflects the currently selected Gantt resolution. You can adjust the resolution to see a resource's utilization for a different date range. Utilization percentages and breakdowns are available for Gantt views of up to three weeks. They aren’t displayed in monthly or longer views.

## Service Territory Utilization

View the aggregate utilization for each service territory at a glance to strategically manage your workforce. You can identify regional imbalances, compare territory workloads, and make informed decisions about service resource allocation and cross-territory support.

The utilization percentage updates automatically as appointments are scheduled, rescheduled, or canceled for any resource within the service territory. Each territory is listed with its aggregate utilization percentage.

A resource assigned to a crew is hidden from the entire territory view. For a relocated resource, only the days that still have availability count toward its home territory's percentage, and those days use the full operating day.

Service territory utilization is the percentage of total booked time relative to the combined booked and remaining available time for service resources in a territory. It's calculated as follows:

Territory Utilization % = \[Total Booked Time ÷ (Total Booked Time + Total Remaining Available Time)\] × 100

The percentage is rounded to the nearest whole number.

 
| Term | Description |
| --- | --- |
| Total Booked Time | Combined duration of scheduled work, estimated travel, and resource absences, including breaks, for service resources in the territory within the selected date range. Resources with no working hours in the selected date range are excluded. |
| Total Remaining Available Time | Sum of each included resource’s remaining available time within the selected date range. Remaining available time is working hours, including normal hours and overtime hours, minus booked time. If booked time exceeds working hours, the resource’s remaining available time is zero. |

To see how time is distributed across a service territory, hover over the utilization percentage located next to the service territory name within the service resource list. A breakdown popover appears showing the aggregate time allocated to work, travel, breaks, and absences, along with remaining available time (1).

![Popover showing a percentage breakdown of a service territory’s utilization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_territory_utilization.png)

The utilization breakdown reflects the currently selected Gantt resolution. You can adjust the resolution to see service territory utilization for a different date range. Utilization percentages and breakdowns are available for Gantt views of up to three weeks. They aren’t displayed in monthly or longer views.

## Service Appointment Side Panel

The Service Appointment side panel lets you view and edit service appointment details directly from the Scheduling Console, while staying within the context of the Gantt and appointment list.

**Opening the Side Panel**

You can open the Service Appointment side panel in several ways.

![Service Appointment side panel showing appointment details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_features_appt_side_panel.png)

- In the Service Appointment popover—accessible from the Gantt, appointment list, or map—click the side panel icon (1).
- Review the service appointment details (2).

To open the side panel, you can also double-click a service appointment tile on the Gantt or a service appointment marker on the map.

The side panel organizes service appointment information across tabs. By default, the panel opens on the Details tab.

 
| Tab | Description |
| --- | --- |
| Details | Service appointment fields organized in sections, such as Service Appointment Info, Date & Time, and Address. |
| Parent Record | Fields from the parent record, such as the work order, work order line item, or account. |
| Related | Related lists linked to the parent record, such as work order line items, skill requirements, and resource preferences. |
| Service Appointment Lifecycle | A timeline of scheduling history for the service appointment, showing changes such as status updates, service resource assignments, and rescheduling. See [Monitor Scheduling History with Service Appointment Lifecycle](https://help.salesforce.com/s/articleView?id=service.pfs_service_appointment_lifecycle.htm&type=5&language=en_US). |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Additional tabs may be available based on your org's configuration. The Service Appointment Lifecycle tab appears in the side panel only if Service Appointment Lifecycle was enabled before using the Scheduling Console for the first time. If it wasn't, ask your admin to add the tab manually in the Service Appointment Side Panel Lightning page. See [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&type=5&language=en_US).

While the side panel is open, you can switch to a different service appointment by double-clicking another appointment tile on the Gantt. The panel refreshes to show the newly selected appointment's details.

**Editing from the Side Panel**

You can edit fields directly from the side panel by clicking the pencil icon next to any editable field, or double-clicking the field itself.

You can also open the side panel directly in editing mode by clicking **Edit** in the Service Appointment popover, or by selecting a service appointment on the Gantt or appointment list and clicking **Edit** in the action bar.

From the Details tab, you can edit service appointment fields. From the Parent Record tab, you can edit the parent record fields. In the Related tab, you can create, edit, and delete related list records.

In editing mode, double-clicking another service appointment tile on the Gantt exits editing mode and loads the new appointment in the panel.