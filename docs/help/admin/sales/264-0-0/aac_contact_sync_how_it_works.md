---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70796ca84cce744e89d934c5effce247245117b67023efe868c857738883acb7
title: How Contacts Sync with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_contact_sync_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee88d2bb4995d47ff8a90a801e4b30e4c16b0e60b0f4f11d4fe230d27653ce1
description: If you use Einstein Activity Capture, learn about how we sync your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t find a match.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Contacts Sync with Einstein Activity Capture

If you use Einstein Activity Capture, learn about how we sync your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t find a match.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## How Contacts Sync with Salesforce Records

When Einstein Activity Capture runs its initial contact sync, it checks to see whether contacts with the same email address exist in Salesforce and your connected account. If Einstein Activity Capture finds contacts with matching email addresses, the two contacts are [mapped to each other](https://help.salesforce.com/s/articleView?id=sales.aac_sync_contact_field_mapping.htm&release=264.0.0&type=5 "When you use Einstein Activity Capture to sync contacts, fields from your Salesforce contacts are mapped to fields in the connected Microsoft or Google account. Learn which fields sync and how they’re mapped. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.") and begin to sync. If Einstein Activity Capture can’t find a contact with a matching email address, it checks whether contacts with the same first and last name exist.

If multiple contacts in Salesforce have matching email addresses, Einstein Activity Capture matches the contact with the most recent activity, most recent updated date, or oldest creation date, depending on your sync configuration.

If no match is found in Salesforce or your connected account, a new matching contact is created.

After the initial sync, Einstein Activity Capture periodically checks whether contacts require syncing.

Einstein Activity Capture also checks whether a contact’s company name matches a Salesforce account’s company name. If a match is found, the Salesforce account is related to the synced contact in Salesforce. If no match is found, the synced contact is added to the Unresolved Items list in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [Einstein Activity Capture - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).

## How Person Accounts Sync with Salesforce Records

If your admin enabled person accounts in Salesforce, your person accounts sync with contacts in your connected account. Person accounts sync the same way as contacts do. Here are a few things to keep in mind when syncing person accounts.

- If you’re set up to sync contacts from your connected account to Salesforce or both ways, create person accounts in Salesforce before you start syncing.
- To match person accounts and contacts, Einstein Activity Capture compares the First Name and Last Name fields in Salesforce to the Company field in your connected account. Changes to the First Name, Last Name, and Company fields don’t sync between applications.

#### See Also

- [Field Mappings for Contact Sync](https://help.salesforce.com/s/articleView?id=sales.aac_sync_contact_field_mapping.htm&release=264.0.0&type=5 "When you use Einstein Activity Capture to sync contacts, fields from your Salesforce contacts are mapped to fields in the connected Microsoft or Google account. Learn which fields sync and how they’re mapped. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.")
- [Guidelines for Filtering Contacts](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_filters.htm&release=264.0.0&type=5 "With contact sync filters, you can select which contacts sync from Salesforce to your users’ Microsoft or Google applications.Learn about how sync filters work differently, depending on how they’re set.")