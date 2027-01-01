---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bb87f486ac799b87595b0641ee5389b01931e240b6f6cb644782075a7773d26
title: Map Views and Routes in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_map_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_map_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a15b93b13df7ad9d8ad245b8683e2d8499cb4e75cecec7e5ae91d3656f4d5f1
description: The map in the Scheduling Console gives dispatchers a clear geographical view of service resources and service appointments, with routes displayed directly.
products:
  - Field Service
release: "264"
---
# Map Views and Routes in the Scheduling Console

The map in the Scheduling Console gives dispatchers a clear geographical view of service resources and service appointments, with routes displayed directly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Viewing a Service Resource's Route

When a service resource is selected, you can display its route directly on the map and compare the planned route with the actual route to verify schedule adherence and identify deviations.

- **Planned route**: Shows the optimized sequence of stops as determined by the scheduling and optimization engine.
- **Actual route**: Shows the resource's real-world movements, tracked from location history.

The planned route is always visible when a resource is selected. To show or hide the actual route, toggle the **Actual Route** layer under **Routes** in the map layers panel.

To view a resource's route from the Gantt, in the service resource list, hover over the resource and click **View Route** in the resource popover (1), or select the resource and click **View Route** in the action bar (2). The map centers on the resource's route.

![Service resource popper and action menu showing the View Route action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_single_resource_view_route.png)

**Viewing Route Details**

You can explore route information directly from the map.

![Route details showing in tooltips including View Route Details link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_single_resource_route_info.png)

- Hover over individual route stops to see the appointment's scheduled start and end times (1).
- Hover over a route on the map to see a tooltip showing the route's total travel time and a link to view additional route information (2).
- Click **View Route Details** to open a panel with more information about the route (3).

## Routes for Crew Resources

When a service resource of type Crew is shown on the map, the route display reflects the structure of the crew.

- **Crew Leader selected**: The map shows the combined planned route and the combined actual route for the entire crew. The actual route is displayed based on the active layer selection.
- **Crew member selected**: The map shows these two routes.
    - The crew's combined planned route, derived from the crew leader's movements.
    - The crew member's own actual location tracking, shown for comparison when the member's actual movements deviate from the crew's actual route. The actual route is displayed based on the active layer selection.

The planned route for a crew member is always taken from the crew. The actual route is taken from the individual crew member.

Home base markers also reflect crew membership. The crew's home base has a dedicated marker based on its Service Territory Membership. For crew members, the home base marker includes an additional indicator showing that the service resource belongs to a crew.

## Viewing Multiple Routes

You can view and compare the routes of up to 50 service resources simultaneously on the map. Viewing routes side by side helps you fix route conflicts before they happen, ensure resources follow their daily plan, and identify opportunities to improve efficiency, such as reassigning service appointments between nearby resources.

When routes are displayed, each resource's route is shown in a distinct color. The map automatically adjusts the view to fit all selected routes.

**View Routes from the Map**

From the map, click **Show Routes** (1) to open a dropdown with a list of service resources and service territories (2). Search for or select specific resources or territories, or select **Select all** to show routes for all resources. When a service territory is selected, the routes of all resources in that territory are shown.

![Show Routes action on the map with the service resources and service territories dropdown showing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_multiple_resources_select_from_map.png)

When you select resources from the dropdown, the **Show Routes** button changes to display the first resource's name along with the number of selected resources (1). To remove all routes from the map, click the clear routes icon (2).

![Territories and resources selected in dropdown and first resource's name along with the number of selected resources showing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_multiple_resources_dropdown.png)

**View Routes from the Gantt**

In the service resource list, select the relevant service resources (1), and then click **View Route** in the action bar (2). The selected resources' routes appear on the map (3). The **Show Routes** button also changes and the clear routes icon appears, the same as when selecting from the map (4).

![Service resources selected from Gantt with View Route action and routes showing on map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_multiple_resources_select_from_gantt.png)

To view details for a route, hover over it to see the route’s total travel time, then click **View Route Details** to open a panel with more information.

## Map Polygons

To improve dispatching efficiency, you can draw custom polygons directly on the map to select all service appointments within a specific geographic area and perform actions on them. Polygons can be saved and reused across sessions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note A service appointment is included in the selection only if its latitude and longitude coordinates fall within the polygon boundary. If a polygon boundary passes through the visual marker of an appointment whose coordinates fall outside the boundary, that appointment isn't included.

**Draw a Polygon**

Draw a polygon on the map to define the area you want to work with.

![Steps for drawing a polygon with guiding popovers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_draw_polygon.png)

- From the map, click **Create Polygon** (1). The map switches to drawing mode and a popover appears to guide you.
- Draw the polygon by clicking on the map (2).
    - Click anywhere on the map to place the first point of the polygon.
    - Continue clicking to add points. After placing the first point, add two or more additional points to complete the polygon.
    - When you have at least three points, click the first point or press Enter to close the shape.
- Click **Done** (3). An action menu appears showing the number of selected service appointments, the available actions, and the save and discard options. You can perform actions on the selected appointments without saving, or continue to the next step to save or discard the polygon.
- Click **Save Polygon** to save the polygon for future use. Enter a name and, optionally, associate it with a service territory. Or click **Discard Polygon** to remove the polygon without saving.

**Perform Actions**

From the polygon action menu (1), you can perform actions on the selected appointments, such as Schedule / Reschedule, Change Status, and Unschedule.

![Polygon action menu showing available actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_map_views_polygon_action_menu.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Actions are limited to 200 service appointments at a time. If the polygon contains more than 200 appointments, actions are unavailable. You can still edit or delete the polygon.

**Manage Saved Polygons**

Saved polygons appear on the map and can be shown or hidden from the map layers panel. To manage a polygon, click it on the map to open the action menu.

- **Edit Polygon**: Modify the polygon shape, name, or associated service territory. If you navigate away with unsaved changes, you're prompted to save or discard them.
- **Delete Polygon**: Remove the polygon from the map permanently.