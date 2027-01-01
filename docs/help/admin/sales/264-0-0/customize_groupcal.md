---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 372fe1174f80d08089af6aef3bf5e7c38a85f6f280439e8799af2aa229e86080
title: Create and Manage a Public Calendar or a Resource Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_groupcal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_groupcal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8dad6e960451654735e1a8380463b3a2afa72d1f5a03556bb0dbf403ad96c8c
description: Use a public calendar to manage group activities. For example, track a group’s events, such as marketing events, product releases, or training classes, or schedule a common activity, such as a team vacation. Use a resource calendar to schedule the use of a shared resource, such as a conference room or an overhead projector.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create and Manage a Public Calendar or a Resource Calendar

Use a public calendar to manage group activities. For example, track a group’s events, such as marketing events, product releases, or training classes, or schedule a common activity, such as a team vacation. Use a resource calendar to schedule the use of a shared resource, such as a conference room or an overhead projector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Essentials</strong>,<strong>Group</strong>, and <strong>Personal</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d81789e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">To manage public calendars:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">To manage resource calendars:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">To view a related record on an event:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81789e72 ">Users must have Read permission</td>

          </tr>
        </tbody>
      </table>

You can create an unlimited number of calendars.

- View and edit your existing public calendars and resource calendars.
    
    From Setup, enter Public Calendars and Resources in the Quick Find box, then select **Public Calendars and Resources**.
- Create a public calendar or a resource calendar.
    1. Click **New**, name the calendar, select **Active**, and save the calendar.
    2. Click **Sharing**. Add the public groups, roles, or people you want to share the calendar with.
    3. In Calendar Access, specify the way you want to share the calendar.
        
        Hide Details
        
        Other people can see whether given times are available, but they can’t see other information about events in the calendar.
        
        Hide Details and Add Events
        
        Other people can see whether given times are available, but they can’t see details of events. Other people can insert events in the calendar.
        
        Show Details
        
        Other people can see detailed information about events in the calendar.
        
        Show Details and Add Events
        
        Other people can see detailed information about events in the calendar, and they can insert events in the calendar.
        
        Full Access
        
        Other people can see detailed information about events in the calendar, insert events in the calendar, and edit existing events in the calendar.
- Delete a public calendar.
    1. From Setup, enter Public Calendars and Resources in the Quick Find box, then select **Public Calendars and Resources**.
    2. Click **Del** next to the name of a calendar.

Ensure that users have the appropriate permissions. For example, an event invitee who doesn’t have “Read” permission on opportunities can’t view the opportunity associated with the event.