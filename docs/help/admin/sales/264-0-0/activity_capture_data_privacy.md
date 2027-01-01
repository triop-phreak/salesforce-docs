---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98f792a82c51ad3074607d4f67685bb2ce5abf75788ea3eb3aa9edd86f82ce03
title: Data Privacy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activity_capture_data_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activity_capture_data_privacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aad43cc94f0f7036002976b4cb3239e8afa3e18766741c7832765051a6a4758
description: Einstein Activity Capture includes several ways for users to sync, store, and share data, as required.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Data Privacy

Einstein Activity Capture includes several ways for users to sync, store, and share data, as required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## Share Emails and Events

Users can control how activities that Einstein Activity Capture adds to Salesforce are shared with other users in your org.

Some Einstein features generate business-related insights from emails that Einstein Activity Capture syncs, including emails that aren’t shared, though the content of the emails and the usernames associated with them are hidden. See [Control How Activities Added by Einstein Activity Capture Are Shared](https://help.salesforce.com/articleView?id=sales.aac_share_with_everyone.htm&language=en_US).

## Email Sharing and Privacy with Sync Email as Salesforce Activity

When Sync Email as Salesforce Activity is turned on, Activity Sharing governs email sharing. Activity sharing rules apply to all activities, including meetings, manually logged emails, and tasks.

To protect email privacy, you can choose to capture the full email content or only the header information. Full email content captures all email details. Header information captures only the sender, recipients, date, and time. It doesn’t capture the subject or body. An admin can configure this privacy setting for the entire org, but users can override it and set their own capture preferences.

To protect your org’s data privacy, Salesforce doesn’t store internal emails within the Salesforce data boundary. Internal emails are emails exchanged between the company’s internal domains defined in Setup. These emails aren’t synced as activity records in Salesforce.

Emails involving excluded domains or addresses aren’t stored or shared in Salesforce. Admins can define excluded domains and addresses for all Einstein Activity Capture users. Users can also add their own excluded email addresses.

For Einstein Activity Capture users with email capture enabled in Setup, Salesforce ingests email data from the external email Inbox. Salesforce processes email data on the Activity Platform Hyperforce infrastructure outside your main Salesforce instance.

Einstein Activity Capture users who are enabled for email capture in Setup have their email data ingested from the external email inbox. The email data is processed on Activity Platform Hyperforce infrastructure outside your main Salesforce instance.

## Event Sharing

Activity Sharing governs event sharing. The activity sharing rules apply to all events conducted through various channels.

## Email and Event Capture Exclusions and Filters

Admins and end users can exclude emails and events from being added to Salesforce by adding an email address or domain to the Excluded Address list. Emails and events associated with persons or companies added to the Excluded Address list aren’t added to the activity timeline of related Salesforce records. These events and emails aren’t synced between Salesforce and the connected accounts.

The org-wide Excluded Addresses list, which the admin creates, can include domains and email addresses. Users can add more email addresses to their own Excluded Addresses list. See [Considerations for Excluding Data from Einstein Activity Capture](https://help.salesforce.com/articleView?id=sales.aac_add_excluded_addresses_considerations.htm&language=en_US) in Salesforce Help.

Admins can add keywords and use basic automatic sensitive content detection to prevent capturing specific email messages. Basic filtering for sensitive content uses pattern matching to exclude messages that contain credit card numbers, US social security and driver license numbers, and Canada social insurance numbers.