---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90868d3f6758cedb8384ab8c3a7e3c0929d29a0d8d3a8353258e7424d5be56af
title: Manage Resources in the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_manage_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ec68b4018727e8fcb82ada5cab0bf605b4ce464a0bfcde3c8ade7220f09b071
description: Keep service resources productive and their schedules realistic. View a route, optimize a schedule, and create absences in the Operations Console, for Workforce Scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Manage Resources in the Operations Console

Keep service resources productive and their schedules realistic. View a route, optimize a schedule, and create absences in the Operations Console, for Workforce Scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

View a resource's route to see where the resource is headed. Optimize a resource's schedule to fill gaps and resolve conflicts. Create absences so that optimization doesn't assign appointments when a resource is unavailable.

Use the Operations Console to handle the following resource-related tasks:

- [View a resource's route](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_resources.htm&release=264.0.0&type=5 "View a resource's route on the map to see the route that the resource takes from their home base to each assigned appointment.").
- [Optimize a service resource's schedule](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_resources.htm&release=264.0.0&type=5 "Automatically reorganize a resource's schedule to maximize utilization and fill scheduling gaps.").
- [Create a resource absence](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_resources.htm&release=264.0.0&type=5 "Create a resource absence to indicate when a service resource is unavailable to work.").

## View a Resource's Route

View a resource's route on the map to see the route that the resource takes from their home base to each assigned appointment.

From the Resources list, hover over a resource and click **View Route** in the window that opens.

## Optimize a Service Resource's Schedule

Automatically reorganize a resource's schedule to maximize utilization and fill scheduling gaps.

Optimization saves you from manually moving appointments on the Gantt. It can also help you resolve scheduling conflicts and last-minute disruptions, such as canceled appointments or lateness, while adhering to your company's policies and rules.

Optimization is available only for field appointments.

1. Hover over a resource in the Resources list.
2. In the window that opens, click **Optimize Schedule**.
    
    The Optimize Schedule side panel opens.
3. Set the optimization date range.
4. Click **Advanced Filters** to expand the section and fine-tune your scheduling results.
5. From **Scheduling Policy**, select a scheduling policy for the optimization.
    
    The scheduling policy selected on the Gantt is used by default.
6. Under **Optimization Scope**, select which service appointments to consider for optimization.
    - **Scheduled Appointments in Date Range** (default): Evaluates only scheduled appointments.
    - **All Appointments**: Evaluates both unscheduled and scheduled appointments.
7. Select **This service resource's schedule** for optimization to consider only appointments from this resource's schedule. Select **Other service resources' schedules** for optimization to consider appointments from other resources' schedules.
8. Click **Run Optimization**.
    
    You can continue working in the Operations Console while Salesforce processes your request.
9. Use the Activity Tracker to monitor progress.
    
    The information is available for 24 hours. When the optimization completes, click **Show Results** to view details about the optimization.

#### See Also

- [Resource Schedule Optimization for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_optimize_rso.htm&release=264.0.0&type=5 "In Workforce Scheduling, use Resource Schedule Optimization (RSO) to reoptimize a single service resource’s schedule when a last-minute disruption occurs. RSO reshapes a single resource’s day due to a shift change, a cancellation, or an unexpected block of unavailability — without affecting the rest of the team. RSO is relevant to field work only.")

## Create a Resource Absence

Create a resource absence to indicate when a service resource is unavailable to work.

During scheduling, service resources aren't assigned to appointments that conflict with their absences.

1. From the **Create** menu, select **Resource Absence**.
2. In the **Resource** field, search for and select the resource.
3. Enter the start and end dates and times.
4. Optionally, enter an address, such as a training location.
    
    For absences that don't span an entire day, such as a morning medical appointment, the absence address is used to determine travel time to and from adjacent service appointments. If there's no address on the resource absence, optimization and scheduling actions use the location of the last event that has a location to calculate the travel time to the next event. The last event can be a home base, service appointment, or resource absence. If the resource absence overlaps with the end of the day, the resource's home base location is used to calculate the travel time.
5. Optionally, select an approval status.
6. Select an absence category.
    - **Busy** or **Out of Office**: Defines the time as unavailable. These absences are pinned to the Gantt and aren't moved during scheduling or optimization.
    - **Break**: Creates a break in the resource's schedule. For field work, breaks that take place during operating hours or shifts can be moved or even deleted during scheduling to fit appointments into the resource's schedule. This is also true of lunch breaks that your admin creates. For on-site work, breaks that take place during operating hours or shifts are pinned to the Gantt and remain in place during scheduling.
7. Optionally, select **Is Absence Approved** to make sure that scheduling takes this absence into account only if it has been approved.
    
    This option is relevant only for the Busy and Out of Office absence categories.
8. Select the type of absence.
    
    The type appears on the Gantt as the reason for the absence but doesn't affect scheduling or optimization.
9. Save your changes.

#### See Also

- [Create Resource Absence Types](https://help.salesforce.com/s/articleView?id=service.wfs_create_resource_absence_types.htm&release=264.0.0&type=5 "Add the types of time off and unavailability that you track for service resources, such as vacation or medical leave.")