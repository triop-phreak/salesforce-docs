---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 560ffe2160b52582d69b8e7d01a3a223762a202141f5babddc63b0d9356dfe7a
title: How Einstein Activity Capture Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 929299fd2559802eb8f1283b0912f01837c83fe064e9f910e3fe772ad244cbaa
description: Einstein Activity Capture captures or syncs email and event data, including participants, from the connected Microsoft or Google account and stores it in Salesforce. Understand at a high-level the relationship between your Microsoft or Google account data and how it connects to and powers your Salesforce data and features.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Einstein Activity Capture Works

Einstein Activity Capture captures or syncs email and event data, including participants, from the connected Microsoft or Google account and stores it in Salesforce. Understand at a high-level the relationship between your Microsoft or Google account data and how it connects to and powers your Salesforce data and features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## Email Messages

Messages sent and received from your email account are captured and saved to Salesforce as email message and task records. Reports and other Salesforce tools, such as flows and triggers, can access email data. The data syncs automatically to the activity timeline of the related account, contact, lead, opportunity, contract, and quote records. Emails sent from within Salesforce are routed through and appear in the connected email account.

When Inbox or Sales Engagement is turned on, email data is used to generate engagement data and you see that along side your messages. When Agentforce Lead Nurturing is turned on, agents use email messages for understanding customer relationships and to inform their recommendations. Email data is also used to create email insights.

Salesforce admins can exclude your company’s internal email domain (and any sensitive internal aliases) so private emails between employees aren’t captured to Salesforce records. See [Considerations for Excluding Data from Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_add_excluded_addresses_considerations.htm&release=264.0.0&type=5 "Admins and users can prevent emails and events connected with a particular email address, domain, keywords, or sensitive content from association with Salesforce records. You can also prevent events from syncing between Salesforce and connected accounts. Make sure that you understand the effects of excluding this data from Einstein Activity Capture.").

If a Salesforce admin set up Einstein Activity Capture before Summer ’25 or if Sync Email as Salesforce Activity isn’t turned on, email data isn’t saved as email message records. The data appears on activity timelines, but it isn’t available to reports or other platform tools. If you’re using a version of Einstein Activity Capture setup before Summer ’25, we recommend updating and migrating your email to Sync Email as Salesforce Activity.

Deep dive: [Emails and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_email_parent.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your email data after it’s captured.") and [How Email Activity Relates to Other Salesforce Records](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_flow.htm&release=264.0.0&type=5 "Einstein Activity Capture tries to associate each address in the From, To, and CC on an email to user, contact, or lead records. The addresses and related activity are also matched with account and opportunity records. The default matching logic considers record ownership, recent activity, and other factors to connect new addresses and activity to your existing data.").

## Calendar Events

Calendars sync between Salesforce and a Microsoft or Google calendar. In Salesforce, the meeting data is saved in event records and appears in My Events in the Salesforce calendar. Einstein Activity Capture links the data to the related contact and lead records and adds it to the activity timeline. Platform tools, such as standard reports, can also access it.

An admin can set up event syncing in different ways.

- **Microsoft or Google to Salesforce (recommended)** Manage and schedule meetings in your Microsoft or Google calendar. This is the fastest way to sync calendar data. Changes that you make in the Salesforce calendar don't sync back to Microsoft or Google. Einstein Activity Capture sends updates continuously but not in real time. Events typically sync within 5 minutes, though can take up to several hours.
- **Salesforce to Microsoft or Google** Manage meetings from either your connected account or Salesforce. Changes that you make on the Salesforce calendar typically take 15 minutes or more to sync back to Microsoft or Google. Don't use this for time-sensitive calendar changes.
- **Both Directions** Make meeting changes in both the external calendar and Salesforce. Sync conflicts can occur, and Einstein Activity Capture gives preference to changes made in a Microsoft or Google calendar.

Deep dive: [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")

## Contacts

Contacts sync in both directions between Salesforce and Microsoft or Google. When you first connect your external account to Salesforce, Einstein Activity Capture scans your account and creates records for contacts that aren't in Salesforce. When you send an email message or add a calendar event, Einstein Activity Capture scans the activity for new data and creates or updates contact records. Reports and other Salesforce tools have access to synced data on contact records.

Use Salesforce as your source of truth for contacts. Sync from Salesforce to your account, not from your account to Salesforce. This prevents users from editing information in their personal accounts and then overwriting the shared Salesforce contact records.

Deep dive: [Contacts and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_parent.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your contact data after it’s captured.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you set up Einstein Activity Capture before Spring '19, your settings don't include event and contact sync. To enable syncing, create an Einstein Activity Capture configuration.

## Data Storage

Data storage is defined retention period that varies by license and edition. After your retention period ends, Salesforce removes the data from the activity timeline. Captured data is also tied to a user's connected account, so deactivating a user or removing their connection can affect the activities visible on related records.

Deep dive: [Data Retention and Deletion](https://help.salesforce.com/s/articleView?id=sales.aac_data_retention.htm&release=264.0.0&type=5 "Find out what data Einstein Activity Capture stores, how much is stored, and how long it’s retained.")

#### See Also

- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")
- [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&release=264.0.0&type=5 "Einstein Activity Capture reduces manual data entry and provides a complete view of your relationship history. Connect your Microsoft or Google account to Salesforce to capture emails and calendar events and relate them to your sales records automatically. Manage your privacy settings to control how activity data appears to teammates while ensuring customer interactions remain current.")
- [Data Retention and Deletion](https://help.salesforce.com/s/articleView?id=sales.aac_data_retention.htm&release=264.0.0&type=5 "Find out what data Einstein Activity Capture stores, how much is stored, and how long it’s retained.")
- [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&type=5&language=en_US)