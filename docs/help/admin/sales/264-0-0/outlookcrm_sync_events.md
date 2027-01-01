---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a68e6036644c31937745d2780f061af5ce5718d10c8c4feccc8e41d27880366d
title: How Events Sync with Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sync_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01a27b8c1efc8cc96a1052295fc8e6ac336000762300b68f3accfa5f56f116c5
description: You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Events Sync with Salesforce for Outlook (Retiring)

You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30458e91">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">To sync events from Outlook to Salesforce</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">Read and Edit on events, and event sync direction set to
            <kbd>Outlook to Salesforce</kbd>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">To sync events from Salesforce to Outlook:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">Read and Edit on events, and event sync direction set to
            <kbd>Salesforce to Outlook</kbd>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">To sync events both ways:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">Read and Edit on events, and event sync direction set to
            <kbd>Sync both ways</kbd>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">
            <span id="outlookcrm_sync_events__MultidayPerm1"><a name="outlookcrm_sync_events__MultidayPerm1"><!-- --></a>To sync multiday events:</span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30458e91 ">
            <span id="outlookcrm_sync_events__MultidayPerm2"><a name="outlookcrm_sync_events__MultidayPerm2"><!-- --></a>Enable Multiday Events on
              activities</span>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

## Which Events Sync

Your Outlook configuration defines which items are set to sync, which direction the data flows between Outlook and Salesforce, and what happens when data conflicts. The event filters in your configuration determine which events sync. The possible filters are:

- TODAY—Syncs events that end on or after today. The start time is 12:00 a.m.
- LAST MONTH—Syncs events that ended on or after the first day of last month.
- LAST N DAYS—Syncs events that ended on or after a specified number of days ago, such as LAST 30 DAYS.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Event updates stop syncing when the event falls outside of the range you're configured to sync.

The following items don’t sync: all-day events beginning on the first day you’re configured to sync, event attendees, events that have occurred in the past (unless those events fall within an event filter that you’ve set), and recurring events that are created in Lightning Experience or the Salesforce mobile app (referred to as event series). Multiday events sync as single events in either direction. Salesforce for Outlook syncs events based on their end dates rather than their start dates. For example, if you're syncing current and future events only, a two-day event that started yesterday still syncs.

## How We Match Events

When events first sync, we either link them with existing events that have the same subject and time or create events if nothing matches. Recurring events match according to that same logic. Additionally, Salesforce for Outlook matches recurring events only if recurrence patterns match in both Salesforce and Outlook. Otherwise, Salesforce for Outlook creates an event.

## How You Assign Events to Salesforce Records

After an event is added to Salesforce, you can assign it to other records using the My Unresolved Items page or the Related To and Name fields on the event record. The event is added to the associated record’s Activity History or Open Activities related list. You can’t save changes if your events have a required custom field or an activity custom field becomes required after items are added to your unresolved events list.

## Who Sees Synced Events in Salesforce

Events that aren't marked as private are visible in Salesforce to you, those above you in your role hierarchy, and anyone who has access to the records they're associated with. You can also grant access to view your calendar to other users, personal and public groups, roles, or roles and subordinates.

## Excluding Certain Records from Syncing in Salesforce for Outlook (Retiring)

If you chose the Sync All Outlook Items option for your sync method during setup, you can exclude certain items from syncing in these ways.

- You can choose to sync items you mark as Private in Microsoft® Outlook®. If you don’t want to sync private items, open Salesforce for Outlook Settings, and deselect the types of private items you don’t want to sync.
    
    If you have synced items in Outlook that you later mark as Private, those items remain in Salesforce. The corresponding Salesforce items, however, will no longer receive updates if you modify the ones in Outlook.
- If you don’t want certain Outlook items to sync, regardless of whether they’re marked as Private, assign them to the category _Don’t Sync with Salesforce_ in Outlook. For details on using categories in Outlook, refer to your Outlook documentation.

#### See Also

- [Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5 "Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.")
- [Resolve Your Synced Events](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_events.htm&release=264.0.0&type=5 "When non-recurring events sync from your email app with Einstein Activity Capture, Lightning Sync, or Salesforce for Outlook, they appear in your Salesforce calendar and on the My Unresolved Items page. Use this page to either assign events to related Salesforce records or confirm that you want to leave them unassigned.")
- [How Recurring Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_recurring_events.htm&release=264.0.0&type=5 "Salesforce for Outlook syncs Salesforce recurring events (repeating events created in Salesforce Classic) with Microsoft Outlook calendars.")