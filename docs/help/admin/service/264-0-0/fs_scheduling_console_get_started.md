---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bf896413affbd99279396bdf7ed31c89bccf1769cbc11891f268be569933f82
title: Get Started with the Scheduling Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_console_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a66e2b11a25462db74aae4698690a0698a932d539e861ce6cd8fdd2f68421e
description: The Scheduling Console is the new dispatching workspace for Field Service, built to replace the Classic Dispatch Console. The two consoles can coexist during the transition period, giving you time to migrate before the Classic Dispatch Console is retired.
products:
  - Field Service
release: "264"
---
# Get Started with the Scheduling Console

The Scheduling Console is the new dispatching workspace for Field Service, built to replace the Classic Dispatch Console. The two consoles can coexist during the transition period, giving you time to migrate before the Classic Dispatch Console is retired.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Layout

The Scheduling Console brings the Gantt, service appointment list, and map together into a single workspace. You can show the map alongside the Gantt or detached into a separate browser tab or window.

- Dispatchers can duplicate the console tab across multiple monitors to view the Gantt, service appointment list, and map simultaneously.
- Dispatchers can drag service appointments from the list or map straight onto the Gantt to schedule or reschedule them.
- Resizable separators between the Gantt, service appointment list, and map help dispatchers adjust the layout to fit their workflow.

## Gantt

The following Gantt features are available in the Scheduling Console or coming in a future release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e111">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e114">Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e117">Not Yet Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e120">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Appointment Side Panel</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p>Replaces the lightbox displayed over the Gantt in the Classic Dispatch Console,
                which was configured via field sets, with an LWC-based side panel.</p>
              <p>A default Lightning page is automatically created based on the existing field set
                configuration. Admins can edit the default page or create their own in Lightning
                App Builder.</p>
              <p style="margin-bottom:0;">See Service Appointment Side Panel in <a href="https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_features.htm&amp;type=5&amp;language=en_US" target="_blank">Features of the Scheduling Console</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Label</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>No change from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Existing Gantt label configurations transfer automatically — no setup
                required.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Label Details</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>New in the Scheduling Console.</p>
              <p>Displays a subtitle directly on the service appointment tile and in popovers,
                giving dispatchers more appointment details at a glance.</p>
              <p style="margin-bottom:0;">Populates the Gantt Label Details field on the Service Appointment object via a
                flow or another type of automation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Dynamic Appointment Color</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>No change from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Default color is based on appointment status; overridden using the Gantt Color
                field. Existing color configurations transfer automatically — no setup
                required.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Color by Scenario</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Color-code appointments based on specific scenarios to override the default
              color.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Zoom</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Smooth, native zoom into any part of the Gantt horizon for seamless movement
                between the big picture and fine detail.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Resolution of 1 Day, 2 Days, 3 Days, and 1 Week</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">No change from the Classic Dispatch Console.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Resolution of 2 Weeks, 1 Month, Long Term</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Set the Gantt to a longer default view such as 2 weeks or 1 month, or add a
              custom view of up to 12 months, to plan long-cycle work. See <a href="https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_long_term_views.htm&amp;type=5&amp;language=en_US" target="_blank">Long-Cycle Work and Long-Term Views in the
                Scheduling Console</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Utilization View</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Territory-Based Time Zone</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>No change from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">The Gantt uses the service territory's time zone. Individual user time zones
                aren't supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Week Numbers</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>No change from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Users can show or hide week numbers on the Gantt.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Holiday Indicators</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Highlight Weekends</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt View Option Filters</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Users can filter out non-working hours and show or hide weekends on the
              Gantt.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Gantt Display Settings</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Users can select the Gantt display times, the first day of the week shown on
              the Gantt, and show or hide week numbers and weekends on the Gantt.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Utilization Percentages</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Utilization percentages are displayed on service resource tiles and next to
                service territory names in the service resource list. Dispatchers can hover over a
                percentage to see a detailed breakdown. Percentages update automatically based on
                schedule updates and reflect the Gantt's date range.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Reschedule, Change Status, Pin / Unpin, Find Candidates, and Unschedule
              Actions</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Dispatch and Unschedule actions applied to multiple service appointments at the
              service territory level aren't available.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Adjust Duration</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Adjust the duration of a service appointment or resource absence directly on the
              Gantt. See Adjust Duration in <a href="https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Actions in the Scheduling Console</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Bundle Action</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Flag Action</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Custom Actions</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p>Existing Apex and
                Visualforce custom actions built for the Classic Dispatch Console transfer
                automatically. Flow-based and LWC-based actions are new and available only in the
                Scheduling Console.</p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_custom_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Custom Actions in the Scheduling
                  Console</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Resource Schedule Optimization, In-Day, and Global Optimization</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p>After each optimization run, shows metrics before and after optimization and a
                breakdown of service appointment updates.</p>
              <p>Global Optimization and In-Day Optimization are separate actions, allowing admins
                to enable both or assign different access levels to different users.</p>
              <p style="margin-bottom:0;">Advanced settings are controlled via permissions — some users can access the full
                configuration, while others can run optimization with a single click.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Activity Tracker</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Centralized, real-time log of all scheduling and optimization processes.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d106921e111 d106921e114 d106921e117 d106921e120 "><strong>Service Resource</strong></td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Resource Popover</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Service resource popover on hover shows skills, skill levels, capacity, and
              available actions. Previously displayed as a lightbox in the Classic Dispatch
              Console with related objects.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Resource Side Panel</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Search service resources by name directly from the Gantt.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Resource Search</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Resource Gantt Label</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>No change from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Existing service resource Gantt label configurations transfer automatically — no
                setup required.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Skills and Service Resource Type Filters</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Custom Service Resource Sorting</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Custom Service Resource Filtering (Along with Working Resources Filter)</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Filtering factors for utilization</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Service Resource Utilization Sorting</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">View resources based on capacity and workload.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Capacity-based Service Resource</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">View all service appointments assigned to a specific capacity-based service
                resource, with the ability to view details and perform actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Resource Absences</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">Create resource absences on the Gantt by selecting
              <strong class="uicontrol">Create</strong> | <strong class="uicontrol">Resource Absences</strong> in the
              Scheduling Console header, or by clicking <strong class="uicontrol">Create Absence</strong> in
              the service resource popover or action bar. Edit and Delete actions are available
              from the resource absence popover or action bar. Resource absence creation using
              drag and drop isn't supported.
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Resource Absence Popover</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Resource Absence Custom Actions</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e111 ">Single and Multiple Service Resource Route Visualization</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e114 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e117 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e120 ">
              <p>Enhanced from the Classic Dispatch Console: Viewing a single service resource’s
                route on the map. </p>
              <p style="margin-bottom:0;">New in the Scheduling Console: Viewing multiple service resource routes on the
                map.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Service Appointment List

The following service appointment list features are available in the Scheduling Console or coming in a future release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e946">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e949">Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e952">Not Yet Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e955">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Create, and Edit Service Appointment List Views</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Via the standard Salesforce service appointments list view.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Search Within a Service Appointment List</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Server-side filtering finds any appointment regardless of the display limit. </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Global Search</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p style="margin-bottom:0;">Admins can configure up to 10 fields for the service appointment global search.
                Previously limited to service appointment ID and service appointment number in the
                Classic Dispatch Console.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Sorting</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Server-side sorting regardless of the display limit.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Match Gantt Dates</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Matches appointments in the list to the Gantt's date range based on the Early
              Start and Due Date (or arrival window) fields. The list can be detached from the
              Gantt's date range to show appointments regardless of their time frame.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Match Gantt Service Territories</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">
              <p>New in the Scheduling Console.</p>
              <p style="margin-bottom:0;">The list can be detached from the service territories shown on the Gantt.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Gantt Rule Violations Filter</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Rule violations are shown only for appointments currently displayed on the
              Gantt and within the Gantt's date range.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Schedule, Reschedule, Dispatch, Unschedule, Show on Gantt, Show on Map, and Pin
              / Unpin Actions</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">The Dispatch and Unschedule actions aren't available at the service territory
              level.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Find Candidates</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">
              <p>Enhanced from the Classic Dispatch Console.</p>
              <p>Includes travel time details and AI-generated explanations for each candidate
                recommendation.</p>
              <p style="margin-bottom:0;">See Find Candidates in <a href="https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Actions in the Scheduling Console</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Bundling</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Flagging</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Schedule / Reschedule Multiple Service Appointments</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Multi-screen Drag and Drop</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">Drag service appointments from the service appointment list to the Gantt,
              across monitors or within the same window.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e946 ">Service Appointment List Filters</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e949 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e952 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e955 ">
              <p>Available filters: To-Do, Unscheduled, Scheduled, Canceled, Gantt Rule
                Violations, In Jeopardy, Match Gantt, Crews, and Contractors.</p>
              <p>Filters are available above the service appointment list.</p>
              <p style="margin-bottom:0;">Admins can enable or disable specific filters for all users, or for users with
                specific profiles or permission sets.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Map

The following map features are available in the Scheduling Console or coming in a future release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1277">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1280">Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1283">Not Yet Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1286">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Map Display</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">
              <p>New in the Scheduling Console.</p>
              <p style="margin-bottom:0;">Displays alongside the Gantt, or in a separate tab or window.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Sync with Gantt and Service Appointment List</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">
              <p>New in the Scheduling Console.</p>
              <p style="margin-bottom:0;">The map data is fully synchronized with the Gantt, the service appointment list,
                or both simultaneously.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Single and Multiple Service Resource Route Visualization</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">
              <p>Enhanced from the Classic Dispatch Console: Routes for a single service resource
                are displayed directly on the map.</p>
              <p style="margin-bottom:0;">New in the Scheduling Console: Enhanced multi-resource route overlay; shows the
                routes of multiple service resources overlaid on the map.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Marker Layers</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">Show or hide service appointment markers, service resource markers, and home
              base locations on the map using map layers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">View and Interact with Existing Map Polygons</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Create and Edit Map Polygons</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Find and Center Service Resources</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">Using the View Route action or map layers.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Find and Center Service Appointments</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 ">&nbsp;</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">Supported for single and multiple appointments.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1277 ">Map Reports</td>

            <td data-label="Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1280 ">&nbsp;</td>

            <td data-label="Not Yet Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1283 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/scheduling_console/fs_sched_console_checkmark.png" alt="Green Checkmark"></span></td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1286 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Additional Supported Features

The Scheduling Console supports the following features with some considerations to keep in mind.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1493">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106921e1496">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1493 ">Service Resource Types</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1496 ">All types of service resources are supported: standard <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_resources.htm&amp;type=5&amp;language=en_US" target="_blank">service resources</a>, <a href="https://help.salesforce.com/s/articleView?id=service.fs_setting_up_contractors.htm&amp;type=5&amp;language=en_US" target="_blank">contractors</a>, and <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_crews.htm&amp;language=en_US&amp;type=5" target="_blank">crews</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1493 ">Service Appointment Types</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1496 ">All types of service appointments are fully supported. See <a href="https://help.salesforce.com/s/articleView?id=service.pfs_schedule_policy.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Field Service Appointments</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1493 ">Agentforce</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d106921e1496 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=service.pfs_copilot_dispatcher_get_daily_summary.htm&amp;release=264.0.0&amp;type=5" title="Agentforce enables you to get an immediate overview of all of the critical service appointments that require your attention today. The summary includes unscheduled appointments due today, emergencies, and in-jeopardy appointments. When Enhanced Scheduling and Optimization is enabled, the overview also includes appointments with rule violations and overlapping appointments.">Get a
                    Daily Scheduling Summary</a>
                  <p>Filters for summary categories aren’t
                    supported in the Scheduling Console.</p>
                </li>

                <li><a href="https://help.salesforce.com/s/articleView?id=service.pfs_copilot_dispatcher_filling_gaps.htm&amp;type=5&amp;language=en_US" target="_blank">Fill gaps with Agentforce</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=service.fs_agentforce_rebook.htm&amp;release=264.0.0&amp;type=5" title="Rebook appointments from the Gantt or by conversing with Agentforce in natural language. Agentforce then ‌contacts the customer to coordinate the appointment at a time that suits them.">Rebook
                    Appointments with Agentforce</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Additional Migration Considerations

Use this table to plan your migration from the Classic Dispatch Console to the Scheduling Console.

  
| Feature | Status | Notes |
| --- | --- | --- |
| CSS and JavaScript UI Customizations | Not Supported |   |
| Group Nearby Appointments | Not Supported |   |
| Reshuffle | Not Supported |   |
| Custom Resource Sorting | Not Yet Available | Currently supports filtering by skills and resource type only. Custom filters, sorting, and the Working Resource checkbox are planned for a future release. |
| Dispatch Console Settings – Gantt row heights | Not Yet Available |   |
| Bulk Actions for 200+ Records | Not Yet Available | The Schedule and Reschedule actions don't have this limit. |
| Flag / Unflag | Not Yet Available |   |
| Map Reports | Not Yet Available |   |
| Gantt KPI Bar | Not Yet Available |   |