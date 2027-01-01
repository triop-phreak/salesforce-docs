---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e392eca30cc7f0755234eee543cb67137fa2bab994452ad3a1f98257b0ddf31
title: Manage Campaigns and Flows with Marketing Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_track_campaigns_with_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_track_campaigns_with_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a053cdf9e6a0031e85376ffe9709de107c18e7a4f6abc9da12e9b9bfbfd3bf5
description: Use the Marketing Calendar to view scheduled campaigns and segment flows, create object calendars for shared campaign visibility, and control which flows appear through list views.
products:
  - Marketing
release: "264"
---
# Manage Campaigns and Flows with Marketing Calendar

Use the Marketing Calendar to view scheduled campaigns and segment flows, create object calendars for shared campaign visibility, and control which flows appear through list views.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43176e45">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43176e45 ">To access Marketing Calendar</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43176e45 ">
            <p>Marketing Cloud Admin permission set</p>
            <p>OR</p>
            <p>Marketing Cloud Manager
              permission set</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Access Marketing Calendar user permission, for Sales users</p>
          </td>

        </tr>
      </tbody>
    </table>

Marketing Calendar provides a centralized hub for marketing teams to plan and organize their campaigns and flows. By default, you see the campaigns, campaign segment flows, and segment flows calendars. You can only hide these calendars but can’t delete or customize the colors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

When you add a user under Other Calendars, the calendar shows that user's events, not their campaigns, or flows.

You can perform these tasks on the calendar:

- Organize your campaigns and flows in daily, weekly, and monthly views.
- Select a calendar event to view detailed information such as type, status, start date, segments, and population.
- Manage campaigns and flows directly from the calendar.
- Create a custom object calendar.
- Add events to the calendar and link them to campaigns.
- Drag a campaign to change its date. However, you can’t drag the segment flows to change the date.

## Access Marketing Calendar

You can access the Marketing Calendar from the Marketing Cloud Next home page, the Marketing Calendar tab, or the App Launcher. The Marketing Calendar integrates with the Sales Calendar.

Campaigns and flows have record-level sharing enabled. The default Campaigns calendar shows only the campaigns that you own.

To see campaigns that other users own, go to **My Calendar**. Create an object calendar on the Campaign object, and filter it by a list view, such as All Active Campaigns. The Campaign segment flows and Segment flow calendars show the flows based on the access defined in their list views.

## Create a Custom Object Calendar

Create a custom object calendar that you can edit, delete, and personalize with different colors. See [Create an Object Calendar in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.calendar_create.htm&type=5&language=en_US) and [Considerations for Calendar created from Salesforce Custom Objects](https://help.salesforce.com/s/articleView?id=sales.calendar_create_limitations.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)

Tip

From **My Calendar**, create an object calendar on the standard Campaign object and filter it by any Campaign list view, such as All Active Campaigns. The object calendar gives your team a shared view of campaigns, including campaigns that other users own.

## Manage List Views

The list view filters include campaign flows and standalone flows, enabled for the Marketing Calendar and correspond to the Campaign Flows and Segment Flows calendars. To view these list views, go to the **Flows** tab in the Marketing app or Flows Object Home in the Automation app.

The list view filters display flows triggered by segments, forms, and events. However, event and form-triggered flows don’t appear on the calendar because they lack a specific start date. The list views filters are created by default. You can edit the list view filters, but can't delete them. The calendar view changes based on the filters that you've applied.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

From **My Calendar**, create an object calendar on the standard Campaign object and filter it by any Campaign list view, such as All Active Campaigns. The object calendar gives your team a shared view of campaigns, including campaigns that other users own.

- **[Add an Event to the Marketing Calendar](https://help.salesforce.com/s/articleView?id=mktg.mktg_add_event_to_calendar.htm&release=264.0.0&type=5)**  
    Track important events by adding them to your calendar. You can also associate these events with campaigns.

#### See Also

- [_Salesforce Help_: Considerations for Using Events and Calendars in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.creating_events_lex.htm&language=en_US)