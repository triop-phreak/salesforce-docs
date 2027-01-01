---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 965a158834f8e8a8038ef9cb73312004989ad5470140bcd1e6c2612ac94d63dd
title: Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6136df8eb252d79626e3aba03a84c4e96ec719b2959e77e35ba84381ddf80efe
description: Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Syncing Between Salesforce for Outlook (Retiring) and Microsoft® Outlook®

Stop duplicating your contacts, events, and tasks in Outlook and Salesforce and start syncing between the two systems with Salesforce for Outlook.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.387959866220733%">
        <col style="width:29.765886287625413%">
        <col style="width:53.84615384615385%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:bottom;" id="d50014e93">User permissions needed to sync</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:bottom;" id="d50014e96">When you sync</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:bottom;" id="d50014e99">You’ll Need</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User permissions needed to sync" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d50014e93 ">Contacts</td>

          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">From Salesforce to Outlook</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Read” on contacts; Contacts sync direction set to
            <kbd>Salesforce to Outlook</kbd>
          </td>

        </tr>
        <tr class="">
          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">Both ways</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Read” and “Edit” on contacts, and
            “Read” on accounts; Contacts sync direction set to <kbd>Sync both
              ways</kbd></td>

        </tr>
        <tr class="">
          <td data-label="User permissions needed to sync" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d50014e93 ">Events and tasks</td>

          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">From Outlook to Salesforce:</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Read” and “Edit” on events; Events and Tasks sync
            direction set to <kbd>Outlook to Salesforce</kbd></td>

        </tr>
        <tr class="">
          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">From Salesforce to Outlook</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Read” and “Edit” on events; Events and Tasks sync
            direction set to <kbd>Salesforce to Outlook</kbd></td>

        </tr>
        <tr class="">
          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">Both ways</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Read” and Edit” on events; Events and Tasks sync direction
            set to <kbd>Sync both ways</kbd></td>

        </tr>
        <tr class="">
          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">Multiday events</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Enable Multiday Events” on activities</td>

        </tr>
        <tr class="">
          <td data-label="When you sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e96 ">Recurring Salesforce tasks to Outlook</td>

          <td data-label="You’ll Need" class="slds-cell-wrap" style="vertical-align:top;" headers="d50014e99 ">“Sync recurring Salesforce tasks to Outlook”</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Before you download and install Salesforce for Outlook, make sure your Outlook folders include the items you want to sync. If you’re syncing from Outlook to Salesforce, moving a record out of a synced Outlook folder deletes that record in Salesforce. If you’re syncing from Salesforce to Outlook, removing a record from Salesforce deletes that record in Outlook.

## Learning about Sync Schedules in Salesforce for Outlook (Retiring)

Salesforce for Outlook syncs your items based on your system activity. Events and tasks sync automatically every ten minutes; contacts sync automatically every hour. If, however, Salesforce for Outlook detects keyboard or mouse inactivity for 30 minutes, the sync frequency for events and tasks changes to 30 minutes. After two hours of inactivity, the frequency for all updates changes to hourly, and after four hours, the frequency changes to every four hours.

You can, of course, sync manually whenever you’d like. Just right-click the system tray icon ![Salesforce CRM for Outlook system tray icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/outlookcrm_sync_on.gif), and then click **Sync** | **Sync Now**.

## Excluding Certain Records from Syncing in Salesforce for Outlook (Retiring)

If you chose the Sync All Outlook Items option for your sync method during setup, you can exclude certain items from syncing in these ways.

- You can choose to sync items you mark as Private in Microsoft® Outlook®. If you don’t want to sync private items, open Salesforce for Outlook Settings, and deselect the types of private items you don’t want to sync.
    
    If you have synced items in Outlook that you later mark as Private, those items remain in Salesforce. The corresponding Salesforce items, however, will no longer receive updates if you modify the ones in Outlook.
- If you don’t want certain Outlook items to sync, regardless of whether they’re marked as Private, assign them to the category _Don’t Sync with Salesforce_ in Outlook. For details on using categories in Outlook, refer to your Outlook documentation.

## How Salesforce for Outlook Syncs Specific Items in Salesforce for Outlook (Retiring)

- **[How Your Contacts Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_contacts_o.htm&release=264.0.0&type=5)**  
    You can keep your important Outlook and Salesforce contacts in sync using Salesforce for Outlook. When contacts initially sync, Salesforce for Outlook checks to see whether a contact with the same email address exists in both Outlook and Salesforce. If a matching email address exists, the two contacts are synced. If it doesn't exist, Salesforce for Outlook checks to see whether a contact with the same first name, last name, and company name exists. If it doesn't exist, a new contact is created and the two are synced.
- **[How Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_events.htm&release=264.0.0&type=5)**  
    You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.
- **[How Recurring Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_recurring_events.htm&release=264.0.0&type=5)**  
    Salesforce for Outlook syncs Salesforce recurring events (repeating events created in Salesforce Classic) with Microsoft Outlook calendars.
- **[How Tasks Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_tasks.htm&release=264.0.0&type=5)**  
    Keep Microsoft® Outlook® and Salesforce tasks in sync.
- **[Automatic Account Assignments for Synced Contacts in Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_assign_account.htm&release=264.0.0&type=5)**  
    After syncing contacts from Outlook, Salesforce for Outlook tries to automatically assign them to accounts.

#### See Also

- [How Your Contacts Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_contacts_o.htm&release=264.0.0&type=5 "You can keep your important Outlook and Salesforce contacts in sync using Salesforce for Outlook. When contacts initially sync, Salesforce for Outlook checks to see whether a contact with the same email address exists in both Outlook and Salesforce. If a matching email address exists, the two contacts are synced. If it doesn't exist, Salesforce for Outlook checks to see whether a contact with the same first name, last name, and company name exists. If it doesn't exist, a new contact is created and the two are synced.")
- [How Events Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_events.htm&release=264.0.0&type=5 "You can keep your Outlook and Salesforce events in sync using Salesforce for Outlook. After an event is in Salesforce, you can assign it to related records, such as contacts, accounts, opportunities, and so on. Syncing events also lets you maintain an accurate view of your availability when you create events and request meetings from your Salesforce calendar.")
- [How Tasks Sync with Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sync_tasks.htm&release=264.0.0&type=5 "Keep Microsoft® Outlook® and Salesforce tasks in sync.")
- [My Unresolved Items](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_items.htm&release=264.0.0&type=5 "Einstein Activity Capture, Lightning Sync, Salesforce for Outlook (Retiring), and Email to Salesforce let you integrate the work you do from your email and calendar applications with Salesforce. Microsoft or Google items that aren’t automatically associated with Salesforce records appear in My Unresolved Items. Sales reps can review the unresolved items and associate them manually.")