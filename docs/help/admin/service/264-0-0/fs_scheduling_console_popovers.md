---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d0a8551af1f1606421881afee50e3ee62a522e7e1c977e981a46b9baa3d985b
title: Popovers in the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_popovers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_popovers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df67a0fd498b582048bc56c875b62a0d55710314862a9e025d897926d65e8d9b
description: Popovers consolidate key information and actions into one unified view for the Service Appointment, Service Resource, Resource Absence, Capacity-Based Resource Tile, Service Territory, and Service Territory Member records. Your dispatchers get quick access to details without navigating away.
products:
  - Field Service
release: "264"
---
# Popovers in the Scheduling Console

Popovers consolidate key information and actions into one unified view for the Service Appointment, Service Resource, Resource Absence, Capacity-Based Resource Tile, Service Territory, and Service Territory Member records. Your dispatchers get quick access to details without navigating away.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Service Appointment Popover

The appointment popover provides quick access to appointment details and actions. The popover opens when dispatchers hover over an appointment tile on the Gantt, an appointment number in the service appointment list, or a service appointment marker on the map.

![Service appointment popover showing rule violations, jeopardy status, fields, and the Change Status and Edit actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_service_appointment.png)

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

Clicking the title opens the configured service appointment side panel. If no side panel page is available, clicking the title opens the record page. To configure the side panel, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

The popover for multiday appointments opens when dispatchers hover over the dark sections of the tile.

![Multiday service appointment popover showing rule violations and fields on the Gantt](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_appointment_multiday.png)

![Gantt bar for a multiday service appointment showing a Non-working hours tooltip over a dark section of the tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_appointment_multiday_hours.png)

Icons and Indicators

A colored square appears beside the service appointment title. By default, the square uses a built-in color based on the appointment’s status category. The appointment’s Gantt Color field overrides that color. If no Gantt Color is specified, emergency and in-jeopardy appointments use a built-in alert color. When a dispatcher selects a Gantt color palette that supplies a color for the appointment, that color takes precedence.

Additional icons appear in the popover when the appointment:

- Is an emergency.
- Is in jeopardy, with the jeopardy reason shown when available.
- Is pinned.
- Spans multiple days, based on the multiday settings.
- Has rule violations. A violation count appears and dispatchers can expand the section to view each violated rule’s name and details.
- Has travel time that exceeds the Gantt display limit.
- Is a bundle or bundle member. For bundles, dispatchers can select **View Appointments** to open a temporary list of the bundle member appointments.
- Is part of a dependency chain. Dispatchers can select **Show Chain List** to open a temporary list of the service appointments in the chain.
- Has no service territory. In this case, all Date/Time fields use the user’s time zone, and the popover shows a notification about it.

You can’t directly customize these indicators, but you can add custom icons that appear beside the title, such as a star for VIP customers or a tools symbol for appointments requiring special equipment. Specify image URLs in the Gantt Icon field on the Service Appointment object. Separate multiple URLs with semicolons. Custom icons appear in the order specified and don’t replace the built-in indicators.

Fields

The appointment popover shows these fixed details first, in this order:

- Scheduled Start
- Scheduled End
- Travel Time to Location and Travel Time from Location. These field values are empty if they exceed the limit defined in Scheduling Console Settings | Scheduling Behavior | Maximum Travel Time (Hours).
- Assigned Resource

The Service Tooltip Gantt field set on the Service Appointment object defines which additional fields appear after the fixed details and their display order. The popover uses your existing field set configuration. To customize the additional details, you can add, remove, or reorder fields in this field set. Fields already shown as fixed details aren’t repeated, and the field set doesn’t change the order of the fixed details.

The fields appear in two columns, except for the Long Text Area fields that appear last, span the full width of the popover, and retain their relative order from the field set.

The dispatcher’s field-level access determines which additional fields they can see. Adding a field to the field set doesn’t grant access to it.

Actions

Up to two built-in actions appear at the bottom of the popover. Additional built-in actions and custom actions are available in the dropdown menu. The actions shown depend on permissions, settings, appointment state, and where the popover was opened. To add [custom actions](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5 "Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header."), use the Service Appointments category.

These actions depend on permissions and your Scheduling Console configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66400e248">Action</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66400e251">Required Permission and Additional Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Change Status</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p>Custom permission: Gantt - Show Change Status Action</p>
                  <p style="margin-bottom:0;">Available transitions depend on the configured status flow.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Edit</strong> / <strong class="uicontrol">View Details</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Uses the default Service Appointment side panel Lightning page. You can
                    customize the default page or use your own Lightning page to control
                    which appointment details dispatchers see. The action appears as
                    <strong class="uicontrol">View Details</strong> when the console is
                    read-only.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Find Candidates</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Custom permission: Gantt and List - Show Get Candidates</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Rebook with Agentforce</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p>User permission: Rebook with Agentforce from Dispatch Console</p>
                  <p style="margin-bottom:0;">Additional configuration is required for the Agentforce Customer Outreach
                    functionality.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Schedule</strong> / <strong class="uicontrol">Reschedule</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Custom permission: Schedule</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Show on Map</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Available from the popover that opens from the Gantt or appointment list
                    when the dispatcher has access to the Scheduling Console map.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Show on Gantt</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Available from the popover that opens from the Map or appointment
                    list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Pin</strong> / <strong class="uicontrol">Unpin</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Custom permission: Gantt - Show Pin Service</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Unschedule</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p style="margin-bottom:0;">Custom permission: Gantt - Show Unschedule</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e248 "><strong class="uicontrol">Bundle</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e251 ">
                  <p>Custom permission: Gantt and List - Bundle and Unbundle</p>
                  <p style="margin-bottom:0;">This action requires appointment bundling to be available and turned on.
                    Related actions include <strong class="uicontrol">Create Bundle</strong>,
                    <strong class="uicontrol">Add to Bundle</strong>, <strong class="uicontrol">Remove from
                      Bundle</strong>, and <strong class="uicontrol">Unbundle</strong>, depending on the
                    appointment’s bundle status. Manual bundle creation also requires a manual
                    bundling policy.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

## Service Resource Popover

The service resource popover provides quick access to resource details, skills, and actions. The popover opens when dispatchers hover over a resource name in the Resources list.

![Service resource popover showing resource details, skills with skill levels, and the View Route and Optimize Schedule actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_service_resource.png)

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

Clicking the title opens the service resource’s record.

Icons and Indicators

The popover shows the image specified in the resource’s Picture Link field, if populated. Otherwise, it uses the related record’s photo, if available. If neither image is available, the popover shows a crew icon for crew resources, a capacity-based resource icon for capacity-based resources, or initials derived from the resource’s name for other resources. The crew icon’s background uses the service crew’s Gantt Color field, if populated, or a default neutral color. When the crew icon is shown, a badge shows the number of crew members, if available. Activity information appears when the required location data is available.

You can customize activity-indicator behavior through these settings and permissions:

- **Activity threshold:** To change the default inactivity threshold, adjust Mark as Offline After (Minutes) in Scheduling Console Settings. A resource-specific offline threshold takes precedence when populated.
- **Activity visibility:** To hide the activity indicator and last active text for selected users, assign the Hide Resource’s Last Seen Time from Gantt custom permission. This permission also affects the indicator on the Gantt, not just in the popover.

Fields

The Resource Lightbox field set on the Service Resource object defines which detail fields appear in the popover and their display order. The popover uses your existing field set configuration.

The fields appear in two columns, except for the Long Text Area fields that appear last, span the full width of the popover, and retain their relative order from the field set.

The dispatcher’s field-level access determines which detail fields they can see. Adding a field to the field set doesn’t grant access to it.

Skills

The Skills section shows the resource’s skills that are valid during any part of the date range shown on the Gantt. Skills appear alphabetically, with skill levels in parentheses when available. Dispatchers can select **All Skills** to open the resource’s skills related list.

The Resource Lightbox field set controls the popover’s detail fields, but not the Skills section.

Actions

Up to two actions appear at the bottom of the popover. Any remaining built-in or custom actions are available in the dropdown menu. The actions shown depend on permissions, settings, and the resource type. To add [custom actions](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5 "Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header."), use the Service Resources category.

These actions depend on permissions and your Scheduling Console configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66400e556">Action</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66400e559">Required Permission and Additional Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e556 "><strong class="uicontrol">View Route</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e559 ">
                  <p>User permission: Show Planned Route</p>
                  <p style="margin-bottom:0;">Available when the dispatcher has access to the Scheduling Console map.
                    The action is unavailable for capacity-based resources.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e556 "><strong class="uicontrol">Optimize Schedule</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e559 ">
                  <p>Custom permission: Resource Schedule Optimization OR User permission: Run
                    Resource Schedule Optimization</p>
                  <p style="margin-bottom:0;">To give dispatchers access to advanced optimization filters, grant the Set
                    Advanced Optimization Filters user permission.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e556 "><strong class="uicontrol">Create Absence</strong></td>

                <td data-label="Required Permission and Additional Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d66400e559 ">
                  <p style="margin-bottom:0;">Custom permission: Create Absences from Gantt</p>
                </td>

              </tr>
            </tbody>
          </table>

## Resource Absence Popover

The resource absence popover provides quick access to absence details and actions. The popover opens when dispatchers hover over a resource absence or break tile on the Gantt.

![Resource absence popover showing absence details and the Delete and Edit actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_resource_absence.png)

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

For non-availability absences, clicking the title opens the resource absence side panel if the dispatcher has the Create Absences from Gantt custom permission. Otherwise, the title opens the record page. Break titles open the record page.

Icons and Indicators

The popover automatically shows an icon identifying a resource absence or a break.

The Resource Absence Lightbox field set doesn’t control these header details.

Fields

The Resource Absence Lightbox field set on the Resource Absence object defines which detail fields appear for records with the Non-Availability record type and their display order.

The fields appear in two columns, except for the Long Text Area fields that appear last, span the full width of the popover, and retain their relative order from the field set.

The dispatcher’s field-level access determines which fields they can see. Adding a field to the field set doesn’t grant access to it.

Break popovers don’t use the Resource Absence Lightbox field set. They show these fixed fields in this order:

- Assigned Resource
- Travel Time to Location
- Start Time
- End Time
- Travel Time from Location

Actions

The Delete and Edit actions appear at the bottom of the popover for users with the Create Absences from Gantt custom permission. These actions aren’t available for breaks.

To add [custom actions](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&release=264.0.0&type=5 "Extend the Scheduling Console with custom actions that give dispatchers quick access to org-specific automations and workflows directly from the Gantt, service appointment list, map, and console header."), use the Resource Absences or Breaks category. Custom actions appear in the dropdown menu for users with the required permissions.

## Capacity-Based Resource Tile Popover

The capacity-based resource tile popover provides quick access to resource capacity information and assigned appointment details. The popover opens when dispatchers hover over a capacity tile on the Gantt.

![Capacity-based resource tile popover showing booking percentage, assigned appointments, and date fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_capacity_tile.png)

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

Clicking the title opens the resource capacity record in a new tab.

When the tile reports allocated appointments or used time, the **View Appointments** link opens a temporary list of service appointments assigned to the resource whose scheduled start falls within the selected tile’s period. An assigned-appointment count also appears when available.

Icons and Indicators

The popover automatically shows a capacity-based resource icon beside the title.

When the percentage booked exceeds 100%, the subtitle uses an alert color to indicate overbooking.

These details are calculated automatically from the capacity record. You can’t customize them through a popover field set.

Fields

The popover shows these fixed fields in this order:

- Start Date
- End Date
- Time Period

You can’t add, remove, or reorder these fields through a field set.

Actions

The capacity-based tile popover doesn’t include built-in scheduling action buttons or support custom Scheduling Console actions.

## Service Territory Popover

The service territory popover provides quick access to a territory’s name and address. The popover opens when dispatchers hover over a service territory marker on the map.

![Service territory popover showing a territory’s name and address on the map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_service_territory.png)

Service territory markers appear on the map when dispatchers show Locations and Service Territories in the map’s layers.

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

Clicking the title opens the service territory record in a new tab.

Icons and Indicators

The popover automatically shows a location icon beside the territory name. You can’t customize this icon through a popover field set.

Fields

The service territory popover doesn’t show any detail fields beneath the header and doesn’t use a field set. You can’t add, remove, or reorder fields in this popover.

Actions

The service territory popover doesn’t include built-in scheduling action buttons or support custom Scheduling Console actions.

## Service Territory Member Popover

The service territory member popover shows a resource’s home base address and territory membership details. The popover opens when dispatchers hover over a home base marker on the map. Although the marker represents the resource’s home base, the popover shows information from the Service Territory Member record, not the Service Resource record.

![Service territory member popover showing a resource’s home base address and territory membership details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_popovers_territory_member.png)

Home base markers appear on the map when dispatchers show Locations and Homebase in the map’s layers.

For information about the title and subtitle, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

Clicking the title opens the service territory member record in a new tab.

Icons and Indicators

The popover automatically shows a home icon beside the title. You can’t customize this icon through a popover field set.

Fields

The popover shows these fixed fields in this order:

- Service Resource
- Service Territory
- Territory Type

Dispatchers can click the Service Resource and Service Territory values to open the related records.

The popover doesn’t use a field set. You can’t add, remove, or reorder its detail fields.

Actions

The service territory member popover doesn’t include built-in scheduling action buttons or support custom Scheduling Console actions.

Custom actions configured for service resources don’t appear in this popover.