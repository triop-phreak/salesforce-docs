---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac095dc7a32514dd01d9cc65f2c0103cfe16b241dc1bffdf8101ea0390aacb9a
title: Control Your Work Environment in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_work_environment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_work_environment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ce189402632bd9ea1c4f1315c6fdc2b4aa10e4b8ffffd5b0b5ee7456688a666
description: Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.
products:
  - Field Service
release: "264"
---
# Control Your Work Environment in the Scheduling Console

Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The Scheduling Console saves the options, settings, and preferences that you selected last time and restores them when you reopen or refresh the tab.

## Modify Your Settings

Access these options from the Settings icon in the header of the Scheduling Console.

![Scheduling Console gear menu open, showing Service Territories, Preferences, Color Palettes, and Keyboard Shortcuts options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_settings_menu.png)

### Service Territories

Define which service territories to show on the Gantt.

1. Click the Settings icon and select **Service Territories**.
    
    ![Add Service Territories dialog listing the available service territories to select](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_service_territories_modal.png)
2. Select the service territories you want to show.
3. To list only the service territories that you’ve selected, select **Show only selected**.
4. Select which service territories to add to the **Starred** tab for quick access.
5. Save your changes.

### Preferences

Modify your Gantt and appointment list preferences.

1. Click the Settings icon and select **Preferences**.
2. Modify your Gantt preferences.
    1. Set the daily start and end times to show on the Gantt.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note The Gantt uses the service territory’s time zone. Individual user time zones aren’t supported.
    2. Select the first day of the week. This day is shown as the first day in weekly views.
    3. Determine whether to show week numbers, show weekends, highlight weekends, and highlight holidays on the Gantt.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note Show weekends only applies to weekly and monthly displays. Even if the setting is disabled, weekends are still shown in daily displays.
    4. Add up to three custom time ranges based on your planning needs. These options are added to the default resolutions. See [Switch Between Gantt Resolutions](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_work_environment.htm&release=264.0.0&type=5 "Focus the Scheduling Console on the service territories, appointments, and resources that matter most to you. Set Gantt and appointment list preferences, and apply color palettes to spot key appointment details at a glance. Filter by skill or resource type to cut visual noise, then show or hide the map and its layers to fit your workflow.").
    5. Determine whether to enable appointment snapping. When enabled, appointments dragged from the Gantt, appointment list, or map snap to align with the nearest neighboring appointment. The snap interval is set in minutes by your admin.
3. Modify your appointment list preferences.
    1. Determine whether to match the appointments shown in the service appointments list with the service territories shown on the Gantt. This setting is selected by default.
        
        When deselected, the service appointment list is detached from the Gantt. You are shown any service appointment that meets the list criteria and is within your viewing permissions, including appointments without an assigned service territory. For live updates, only appointments that match the Gantt’s service territories are updated dynamically.
    2. Determine whether to match the appointments shown in the service appointment list with the date range shown on the Gantt. This setting is selected by default.
        
        When selected, the service appointment list shows appointments that are either currently scheduled on the Gantt or can be scheduled on the Gantt within the visible date range. In other words, these appointments fall within the Early Start and Due Date (or arrival window) fields.
        
        When deselected, all appointments that meet the service appointment list criteria and are linked to the Gantt’s service territories are shown, regardless of their time frame. For live updates, the default date range for Gantt updates is set to 7 days before and 30 days after the current date.
4. Save your changes.

### Color Palettes

Color-code appointments by applying a palette, so you can quickly focus on what matters most across the Gantt, appointment lists, popovers, and map.

Colors carry across the console and affect appointment tiles on the Gantt, the status pill in appointment lists, the status icon in appointment popovers, and appointment markers on the map. Your color palette selection doesn’t affect what other dispatchers see.

1. Click the Settings icon and go to **Color Palettes** to change the default selection.
    
    ![Color Palettes menu showing the Select Color Palette options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_color_palettes_menu.png)
2. Switch palettes as operational focus shifts throughout the day.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Make sure to check what the active palette means before interpreting a color. Palette colors take precedence over the usual status, emergency, and jeopardy colors. Red therefore doesn’t necessarily mean an emergency when a palette is applied. Use the appointment’s status and emergency/jeopardy indicators as additional cues. Applying a palette changes the display, not the appointment’s saved data.
3. Create your own color palettes.
    1. Click **Manage Color Palettes**.
    2. In the side panel, click **New Color Palette**.
    3. Create a palette based on these service appointment field types.
        
        Picklist
        
        Provides colors for each configured value.
        
        Checkbox
        
        Provides colors for selected versus not selected.
        
        Number, currency, or percent
        
        Provides colors for ranges between two values.
        
        Date or date/time
        
        Provides colors for time ranges relative to the current time.
        
        Date palettes aren’t tied to the date you’re viewing on the Gantt. They use the current time and refresh every 10 minutes, rather than continuously.
        
        Address
        
        Provides colors for the distances from a specified reference location.
        
        Address-based palettes use aerial distance, not driving distance or distance from the assigned service resource. Missing values or unmapped picklist values can produce an empty-value color or fall back to normal appointment coloring.
        
        Text and lookup fields aren’t supported.

## Switch Between Gantt Resolutions

By default, the Gantt shows a single day view. Switch between the available resolutions to suit your business needs.

1. Click the Gantt resolution dropdown.
    
    ![Gantt resolution dropdown showing the available time range options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_gantt_resolution_menu.png)
2. Select a daily or weekly resolution, or a long-term resolution to plan long-cycle work. See [Long-Cycle Work and Long-Term Views in the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_long_term_views.htm&type=5&language=en_US).

## Show or Hide the Map

The map gives you a clear geographical view of service resources and service appointments, with routes displayed directly.

The map shows data for a single day. If the Gantt view spans multiple days, the map shows data corresponding to the first day of the Gantt’s date range. The service resource route is also visible on the map. You can view the map alongside the Gantt and the service appointment list view, or open it separately in a new tab.

To maintain visual clarity, the map groups nearby service appointments into clusters when you zoom out to view larger geographic areas.

![Map icon highlighted in the Scheduling Console toolbar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_map_toggle.png)

### Show or Hide Map Layers

When showing the map, you can also control what you see on the map.

![Map Layers panel showing the available layers and their visibility toggles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_work_environment_map_layers_panel.png)

These map layers are available:

Details

- Map Type: Switch between Default, Grayscale, and Satellite.
- Traffic: Turned off by default.

Service Appointments

Controls whether the map shows appointments from the Gantt, the service appointment list, or both.

Appointments from the Gantt are shown for the first day of the Gantt’s date range. Appointments from the service appointment list appear on the map only when their dates overlap the map’s display window. For scheduled appointments, the period from Scheduled Start through Scheduled End must overlap this window. For unscheduled appointments, the period from Earliest Start Permitted through Due Date must overlap it.

Service Resources

Shows service resource markers on the map.

Routes

Shows both actual and planned routes. For crew service resources, the route display depends on whether a crew leader or a crew member is selected.

Locations

Turned off by default. Shows the home base (Service Territory Member) and service territories.

Polygons

Turned off by default. Shows the available polygons.

## Filter the Gantt and Resources List

Focus on the most relevant service appointments and resources by narrowing what the Gantt shows.

Advanced filtering options reduce visual noise and narrow the schedule to exactly what you need.

1. From the Gantt header, click the Filter icon.
2. Filter the Gantt by skills.
    1. Determine whether the skills can be included or must be included.
    2. Select one or more skills.
3. Filter the Gantt by resource type.
    1. Select one or more resource types.
    2. Determine whether to show working resources.
    3. If you’re showing working resources, determine whether to hide absent technicians.
4. Save your changes.
    
    The Gantt and Resources list show the appointments and resources that match your filters.

## Filter the Appointment List

Use predefined filters to define which appointments to show in the appointment list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Filters don’t narrow the records that appear on the Gantt.

1. From the appointment list header, click the Filter icon.
2. Select one of these filters at a time.
    
    To-Do
    
    Service appointments that match one of these criteria, and whose status category isn't Canceled or Completed.
    
    - The status category is None.
    - The appointment has rule violations.
    - The appointment is In Jeopardy.
    
    Unscheduled
    
    Service appointments that are missing a scheduled start or a scheduled end and the status category isn’t Canceled.
    
    Scheduled
    
    Service appointments that have a scheduled start and end time.
    
    Gantt Rule Violations
    
    Service appointments that are currently on the Gantt and have a rule violation.
    
    In Jeopardy
    
    Service appointments that are marked In Jeopardy and their status category isn’t Canceled.
    
    Match Gantt
    
    Service appointments that are currently shown on the Gantt, which means they have one or more assigned resources and fall within the defined time frame.
    
    Canceled
    
    Service appointments whose status category is Canceled.
    
    Crews
    
    Service appointments that are assigned to a crew resource, or whose parent work order or work order line item has a minimum crew size or recommended crew size value filled in.
    
    Contractors
    
    Service appointments that are assigned to capacity-based resources.
3. To remove the filter, click it again or select a different filter.

## Switch Between List Views

By default, the appointment list shows all appointments in the All Service Appointments list view.

You can switch between the list views to suit your business needs.

1. Click the name of the current list view.
2. Select a list view that you’ve created or your admin shared with you.