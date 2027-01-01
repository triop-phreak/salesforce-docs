---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eec6821c825984a639807ac550ee6c81f859d02e04dd3fa3fb56eb08d6b00d92
title: Get Ready to Sync Events with Lightning Sync for Microsoft® Exchange
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/productivity_sync_exchange_user_get_ready_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_user_get_ready_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96052a80d51fd68dd16506488d9767fa4f133d0038b6462f0f71b6cddc12ee4a
description: You can choose which events sync from your Microsoft® calendar application to Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Get Ready to Sync Events with Lightning Sync for Microsoft® Exchange

You can choose which events sync from your Microsoft® calendar application to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d159812e79">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">To sync events both ways:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">
            <p>Read and Edit on events </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Event sync direction set to Sync both ways in
              an active Lightning Sync configuration</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">To sync events from Salesforce to Exchange:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">
            <p>Read on events</p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Event sync direction set to Salesforce to Exchange in an
              active Lightning Sync configuration</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">To sync events from your calendar to Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159812e79 ">
            <p>Create on events</p>
            <p>AND</p>
            <p>Event sync direction set to Exchange to Salesforce in
              an active Lightning Sync configuration*</p>
            <p style="margin-bottom:0;">*If admins enable the Automatically relate
              events to Salesforce records option in a user’s sync configuration, users should
              also have Read on contacts and leads to take advantage of that feature.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

If your administrator has set up Lightning Sync for Microsoft Exchange, your events sync automatically between your Microsoft calendar to Salesforce. Events sync when you create or update them. If you’ve got many events, your first sync could take some time.

Admins decide in what direction your events sync: between Salesforce and your Microsoft Exchange server, or just one way. Ask your admin in which direction you’re set up to sync, so you know where to update your events.

Admins can select more settings to define your sync experience. Ask your admin about how you’re set up to sync in these cases:

## Prevent Personal Events from Syncing

You can prevent events from syncing with Salesforce in different ways.

- Create a separate calendar in your calendar application to keep track of your personal events. Lightning Sync is designed to sync only your default Microsoft Exchange calendar to Salesforce.
- Ask your admin if your sync configuration is set up to sync private events. If you’re not syncing private events, you can assign your personal events with the Private option from your calendar application, and those events won’t sync with Salesforce.
    
    For example, you can mark an event as private from Microsoft Outlook® like this.
    
    ![Mark an event as private to prevent it from syncing with Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync__mark_events_private.png)

## Respond to Event Invitations from Your Microsoft Calendar

Your responses to event invitations don’t sync from Salesforce to your Microsoft Exchange-based calendar. To avoid overwriting your attendance status, [learn where is best to accept and decline event invitations based on your sync direction](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_exchange_respond_events.htm&release=264.0.0&type=5 "To avoid overwriting your attendance status when syncing with Einstein Activity Capture or Lightning Sync, consider your sync direction before you accept and decline event invitations.").