---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e55b3d2fc853eb118d559685d0b450cff70d09c01f4c2f4957639812cc6f6ad6
title: Manage Events in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/viewing_events_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.viewing_events_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aef1331643bc6087838044b354c677c766f0c46548b50e7db228ef637ba6680a
description: Create, update, and track meetings using the Home page, your calendar or calendars you create, the Kanban Board, or the activity timeline.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Manage Events in Lightning Experience

Create, update, and track meetings using the Home page, your calendar or calendars you create, the Kanban Board, or the activity timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>All</strong> Editions except <strong>Personal</strong> and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119924e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119924e63 ">To create events</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119924e63 ">Edit Events</td>

          </tr>
        </tbody>
      </table>

- On the Home page, Today’s Events shows the next five meetings on your calendar today. Past events drop off the list as the day progresses.
- In the navigation menu, choose **Calendar** to work with all your events and to create events.
    - Share your event calendar with others, subscribe to your coworkers’ calendars, and (if you have permission) add events to their calendar and edit their events.
    - Create other calendars from a standard or custom object: Choose the date field you want to track, and the calendar displays data in that field as calendar items.
    - To view more events simultaneously in list views, select **Table** view. Use the predefined lists or use your own filters, such as contacts or accounts, to focus on specific events.
- On the Kanban Board, opportunities show alerts when no open activities exist. To create an event, click the yellow triangle.
- Use the activity timeline to monitor and update upcoming and past events on an opportunity, a lead, an account, or a contact.
- If your admin or coworkers haven’t given you access to coworkers’ calendars, use activities reports to view events owned by people below you in the role hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can remove a contact or a record from an event without deleting the event. For example, suppose that an event is related to Contact A and Contact B, but you want to relate it only to Contact A. Instead of deleting the event, remove Contact B from the Name field.

#### See Also

- [Use Calendars to Track and Visualize Dates in Salesforce Objects in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.calendar_create_examples.htm&release=264.0.0&type=5 "Want an easy, visual way to track upcoming or ongoing campaigns? Support cases? Retail store events? Opportunities due to close? Create a calendar from a standard or custom object: Choose a date field that represents data you want to track, and the calendar displays data in that field as calendar items. You can customize most calendars by applying a list view. We’ve included a few popular examples. You can hide or show calendars, and you can edit and delete them. Some considerations apply to creating calendars.")