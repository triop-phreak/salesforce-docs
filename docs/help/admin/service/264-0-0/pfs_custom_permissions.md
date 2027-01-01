---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e58ce9c7e18575a5d0927c7a82c46ffb50048a0b9564d0085d66a98d14ba23f6
title: Set Custom Permissions for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_custom_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_custom_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e3b7df93c21a2a493a8a7a4b6a59b5c6e97f4f61911978a2099a91660dd82e
description: The Field Service managed package includes custom permissions that control users’ access to actions and views. For example, you can control access to bulk actions, such as dispatching, optimizing, and scheduling, or the ability to drag appointments in the Gantt.
products:
  - Field Service
release: "264"
---
# Set Custom Permissions for Field Service

The Field Service managed package includes custom permissions that control users’ access to actions and views. For example, you can control access to bulk actions, such as dispatching, optimizing, and scheduling, or the ability to drag appointments in the Gantt.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The list of Custom Permissions is on the Custom Permissions page in Setup. To assign them to users, add the custom permissions to a permission set. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Select the permission set and then select **Custom Permissions**. For example, add them to the Field Service Admin, Field Service Dispatcher, and Field Service Community Dispatcher custom permission sets before adding assigned users.

Assign users the extended custom permissions marked in the table for the actions they need. The table indicates which permissions apply to the Classic Dispatch Console, the Scheduling Console, or both. The Scheduling Console enforces applicable extended custom permissions automatically; no additional activation is required. In the Classic Dispatch Console, assign the required permissions to users before activating Extended Custom Permissions in **Field Service Settings** | **Dispatcher Console UI**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you activate the extended permissions for the Classic Dispatch Console without first adding them to users, you make the Gantt read-only. Activation is required only after in existing orgs and is irreversible. **Extended Custom Permissions** is automatically activated in Salesforce as of Summer ’20.

The Scheduling Console uses both managed-package custom permissions and app permissions to control access to actions and views. The table indicates which custom permissions apply to each console. For information about configuring Scheduling Console app permissions, see [Set Up the Scheduling Console](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_console_setup.htm&release=264.0.0&type=5 "Set up the Scheduling Console using Salesforce Go or by completing the steps manually. Salesforce enables the Scheduling Console for you.").

The managed package custom permissions use the FSL namespace prefix.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:75%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87637e125">Custom Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87637e128">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Abort Optimization Request</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Abort an optimization request from
            the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Bundle</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Bundle selected appointments from
            the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Dispatch</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Dispatch selected appointments from
            the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Optimize</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Submit an optimization request from
            the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Schedule</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Schedule selected appointments from
            the appointment list or from polygons.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Unbundle</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Unbundle selected appointments from
            the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Bulk Unschedule</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Unschedule selected appointments
            from the appointment list or from polygons.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Create Absences from Gantt</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Create
            resource absences on the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Create Custom Gantt Filters</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Create custom filters for
            appointments on the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Do Not Use Google Maps</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Prevent Google Maps from showing in
            the Classic Dispatch Console. To prevent it from showing, you must create a custom
            permission with the API name Do_Not_Use_Google_Map. See <a href="https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&amp;language=en_US" target="_blank">Create Custom Permissions</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Enable Check Rules - All Services</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Initiate a rule validation check on
            demand. This checks rules for all services loaded on the Gantt when the rule
            validation frequency isn’t <strong class="uicontrol">Always</strong>.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Fill-in</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Fill in schedule gaps from the
            resource action menu.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Fix Overlaps</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Resolve overlapping appointments
            from the resource action menu.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Enable Adjusting Duration</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Requires
            the Gantt and Map - Enable Drag and Drop custom permission. Edit the start and end
            time of a service appointment or resource absence on the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Enable Gantt Locker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Lock and unlock the Gantt chart
            using the Gantt locker. This action also disables dragging appointments to the Gantt
            from the appointment list or map. Standard and custom actions on the appointment list
            and map are still shown and enabled according to your org’s setup. This permission is
            an extended custom permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Enable Gantt Policy Picker</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Select a nondefault policy for
            scheduling and calculating rule violations. This permission is an extended custom
            permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Show Change Status Action </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Change
            the status from the Gantt. Without this permission, users can’t dispatch from the map.
            This permission is an extended custom permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Show Pin Service</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Pin or
            unpin appointments from the Gantt. This permission is an extended custom
            permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt - Show Unschedule</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console.
            Unschedule appointments from the Gantt. This permission is an extended custom
            permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and List - Bundle and Unbundle</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Bundle
            and unbundle service appointments from the Gantt or from the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and List - Enable Bulk Check Rules</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Check rules for multiple service
            appointments from the Gantt or from the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and List - Enable Check Rules</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Check rules for a single service
            appointment from the Gantt or from the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and List - Rebook with Agentforce</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">
            <p>Applies only to the Classic Dispatch Console. Notify a customer that their
              appointment needs to be rebooked from the Gantt or from the appointment list. </p>
            <p style="margin-bottom:0;">The
              Scheduling Console and the Classic Dispatch Console use the Rebook with Agentforce
              from Dispatch Console user permission. The Rebook with Agentforce action, available
              from the Gantt and appointment list, doesn’t require the custom permission. See
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_agentforce_rebook.htm&amp;release=264.0.0&amp;type=5" title="Rebook appointments from the Gantt or by conversing with Agentforce in natural language. Agentforce then ‌contacts the customer to coordinate the appointment at a time that suits them.">Rebook
                Appointments with Agentforce</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and List - Show Get Candidates</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Find
            resources for an appointment from the appointment list or from the Gantt. This
            permission is an extended custom permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt and Map - Enable Drag and Drop</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Drag
            selected services and resource absences from the appointment list, map, or Gantt, and
            place them on the Gantt. This permission is an extended custom permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt Palettes Edit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Create,
            edit, and delete Gantt palettes.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Gantt Palettes View</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. View the
            Palettes tab in the Gantt, and apply the selected palette.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Group Nearby</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">
            <p>Applies only to the Classic Dispatch Console. Adjust the schedule on the Gantt to
              find other appointments on that day that are close to the selected
              appointment.</p>
            <p style="margin-bottom:0;">Group Nearby isn’t supported in the Scheduling Console. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Hide Actual Routes from Resource Map</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Hide the
            Actual Route from the service resource’s map.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Hide Live Positions from Dispatcher Console Map</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Hide the
            Live Positions marker from the Classic Dispatch Console map.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Hide Live Positions from Resource Map</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Hide the Live Positions marker from
            the service resource’s map.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Hide map on Emergency Wizard</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Hide the map view in the Emergency
            Wizard to show only candidates.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Hide Resource’s Last Seen Time from Gantt</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Hide the
            service resource’s Last-Seen indicator from the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Include Keep Scheduled in Optimize Window</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show the Keep Scheduled Criteria
            setting in the Optimize window.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Longterm View </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Long-Term Gantt view in the Classic Dispatch Console. When this permission is enabled,
            the Long-Term Gantt view replaces the multi-day view.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Map Polygons - Show In Jeopardy</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show the In Jeopardy flag from a
            map polygon. This permission is an extended custom permission.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">MDT View</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show the multi-day view in the
            Classic Dispatch Console. The Long-Term Gantt view replaces the multi-day
            view.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Monthly Utilization</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show utilization in the Gantt
            resolution menu in the top-right corner.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Policy Picker in Appointment Booking</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Change the scheduling policy in the
            Book Appointment action.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Policy Picker in Get Candidates</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Change the scheduling policy in the
            Get Candidates action.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Polygons - create\update</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Create
            and update map polygons.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Polygons - view</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. View map
            polygons.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Publish custom Gantt filters</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Share custom filters for
            appointments on the Gantt.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Reshuffle</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">
            <p>Applies only to the Classic Dispatch Console. Reshuffle appointments from the
              appointment action menu or when you right-click services on the Gantt.</p>
            <p style="margin-bottom:0;">Reshuffling
              isn’t supported in the Scheduling Console.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Resource Schedule Optimization</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">
            <p>Applies to both the Classic Dispatch Console and the Scheduling Console. Optimize
              a resource’s schedule from the resource action menu.</p>
            <p style="margin-bottom:0;">In the Scheduling Console,
              users can access this action with either this custom permission or the Run Resource
              Schedule Optimization app permission. To prevent access, ensure that neither
              permission is granted to the user.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Schedule</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Schedule
            an appointment from the appointment list or from the map.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Canceled</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Canceled appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Contractors</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Contractors appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Crews</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Crews appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Exclude Bundle Members</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show service appointments that
            aren’t bundle members in the appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Flagged</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show the Flagged appointment
            list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Gantt</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Gantt appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - In Jeopardy</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            In Jeopardy appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Rule Violating</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Rule Violating appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Scheduled</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Scheduled appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Selected</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show the Selected appointment
            list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Todo</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Todo appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Service List View - Unscheduled</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies to both the Classic Dispatch Console and the Scheduling Console. Show the
            Unscheduled appointment list.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Streaming API</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. After activating Gantt
            Live Updates, use the streaming API to send live streaming updates of the Gantt. When
            this permission is disabled, users see only Gantt changes timed using the interval
            defined in <span class="menucascade"><strong class="uicontrol">Field Service Settings</strong> | <strong class="uicontrol">Dispatcher Console UI</strong> | <strong class="uicontrol">Timed Updates</strong></span>.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">Utilization on Service Territory</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. For the selected Gantt
            horizon, view utilization percentages for each territory’s workforce.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Permission" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e125 ">View resource on secondary STM</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d87637e128 ">Applies only to the Classic Dispatch Console. Show a resource’s
            secondary territory membership on the Gantt.</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example

To limit the dispatchers who can optimize your schedule so the system isn’t bogged down with optimization requests, remove custom permissions for bulk actions in the Classic Dispatch Console:

- FSL.Bulk Dispatch
- FSL.Bulk Optimize
- FSL.Bulk Schedule
- FSL.Bulk Unschedule

A user with the FSL.Bulk Optimize custom permission sees the **Optimize** action. Users without it can’t run an optimization. Removing any of these custom permissions hides the action in the user interface.