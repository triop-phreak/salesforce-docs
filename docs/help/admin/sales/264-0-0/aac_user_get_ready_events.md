---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4185fbdbb5213b45b4b0b792b8835cfc13bd3d36091567947a1b80534fc023ab
title: Get Ready to Sync Events from Salesforce for Outlook (Retiring) Using Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_user_get_ready_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_user_get_ready_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702f07f7da2b0c313b881bca78b7e4e75b11e305b4b4d659982247c05c17cf0a
description: You can choose which events sync from your Microsoft® Outlook® calendar to Salesforce using Einstein Activity Capture.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Get Ready to Sync Events from Salesforce for Outlook (Retiring) Using Einstein Activity Capture

You can choose which events sync from your Microsoft® Outlook® calendar to Salesforce using Einstein Activity Capture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21792e130">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21792e130 ">To sync events both ways:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21792e130 ">
            <p>Read and Edit on events </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Event sync direction set to Sync both ways in
              an active Einstein Activity Capture sync configuration</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21792e130 ">To sync events from Outlook to Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21792e130 ">
            <p>Create on events</p>
            <p>AND</p>
            <p>Event sync direction set to Exchange to Salesforce in
              an active Einstein Activity Capture sync configuration*</p>
            <p style="margin-bottom:0;">*If admins enable the Relate
              synced events to Salesforce records option in a user’s sync configuration, users
              should also have Read on contacts and leads to take advantage of that
              feature.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

If your administrator has set up Einstein Activity Capture, your events sync automatically between Outlook and Salesforce. Events sync when you create or update them. If you’ve got many events, your first sync could take some time.

Admins decide in what direction your events sync: Exchange to Salesforce, Salesforce to Exchange, or both directions. Ask your admin in which direction you’re set up to sync, so you know where to update your events.

Admins can select more settings to define your sync experience. Ask your administrator about how you’re set up to sync in these cases:

- Are you syncing private events?
- Are events that you delete in one calendar automatically removed from the other?
- Are your events automatically related to relevant Salesforce contacts, or one relevant lead?
- Are you syncing event series (repeating events created in Lightning Experience or the Salesforce mobile app)?

## Prevent Personal Events from Syncing

You can prevent events from syncing with Salesforce in different ways.

- Create a separate calendar in your calendar application to keep track of your personal events. Einstein Activity Capture syncs only your default Outlook calendar to Salesforce.
- Exclude events from syncing based on the organizer’s or sender’s email address. See [Exclude Emails and Events from Your Salesforce Activities](https://help.salesforce.com/s/articleView?id=sales.aac_add_excluded_addresses.htm&release=264.0.0&type=5 "When you add email addresses to your Excluded Addresses list, emails and events with those addresses aren’t added to the activity timeline of related Salesforce records. Events aren’t added to the Salesforce calendar. And events aren’t synced between Salesforce and the connected accounts."). The excluded addresses list also prevents emails and events from being captured and added to the activity timeline of related records.
- Ask your admin if your sync configuration is set to sync private events. If you’re not syncing private events, you can assign events with the Private option from your calendar application, and those events don’t sync with Salesforce.
    
    For example, you can mark an event as private from Microsoft Outlook® like this.
    
    ![Mark an event as private to prevent it from syncing with Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/exchange_sync__mark_events_private.png)

## Respond to Event Invitations from Outlook

Your responses to event invitations don’t sync from Salesforce to Outlook. To avoid overwriting your attendance status, [learn where is best to accept and decline event invitations based on your sync direction](https://help.salesforce.com/articleView?id=lightning_sync_user_exchange_respond_events.htm&language=en_US).