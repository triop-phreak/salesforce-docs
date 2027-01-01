---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d0b1cbcf0487aa98abfb3bdce08dc8f77787716841a49fd9aa6edc748d0b9d
title: Contact Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_sync_contact_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7409afdcf78bae4c7322496b45a6895d1fdbbdf600a04f7e01eccc840d2b84
description: If you’re set up for Lightning Sync, learn about how we match your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t resolve a match, and how often items sync between applications.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Contact Sync

If you’re set up for Lightning Sync, learn about how we match your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t resolve a match, and how often items sync between applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Which Contacts Sync and How Are They Matched?

When Lightning Sync runs its initial contact sync, it checks to see whether contacts with matching email addresses exist in both Salesforce and Microsoft or Google. If email addresses match, the two contacts are mapped to each other and begin to sync. If there isn’t a match, Lightning Sync checks whether there’s a match between the first and last name. If there’s a match, then those contacts are mapped to sync. If there isn’t a match, a new contact is created, and those two contacts are mapped to sync. If multiple contacts have matching email addresses, Lightning Sync chooses a contact that meets the matching criteria your Salesforce admin chose in your sync configuration. Matching criteria options include most recent activity, last updated, and oldest creation date. Those contacts are then mapped to sync.

Lightning Sync also checks for a match between a contact’s company name in Microsoft or Google and an account’s company name in Salesforce. If there’s a match, the Salesforce account is related to the synced contact in Salesforce. If there isn’t a match, the contact is added to the Unresolved Items list in Salesforce.

After the initial sync, Lightning Sync periodically checks whether there are new or updated contacts that require syncing. There are various factors that can impact sync wait time, such as:

- When many users are set up to start syncing around the same time
- When sync is pending for a significant number of contacts

For example, at a large company, an extended wait time is likely upon the first sync.

Lightning Sync can also sync Salesforce person accounts with Microsoft or Google contacts. Other than the explicitly stated differences, person accounts sync like contacts do. See [Person Account Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_pa.htm&release=264.0.0&type=5 "Learn how and when Lightning Sync syncs person account details between Google Contacts or Microsoft® contacts and Salesforce.").

To learn more about your sync direction and other sync settings, talk to your Salesforce admin. To familiarize yourself with features, see [Learn About Lightning Sync for Microsoft® Exchange Features](https://help.salesforce.com/articleView?id=productivity_sync_exchange_admin_overview.htm&language=en_US) or [Learn About Lightning Sync for Google Features](https://help.salesforce.com/articleView?id=productivity_sync_exchange_admin_overview.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).

## Unresolved Contacts

Sometimes Lightning Sync can’t match contacts or accounts automatically. When that happens, Lightning Sync lists partial matches on the Unresolved Items page in your Personal Settings.

To match unresolved contacts, decide whether you want to sync the Microsoft or Google contact to an existing Salesforce contact, or create a contact. Or you can update the Salesforce account with the information required to find a match, such as first name, last name, company name, or email address.

If you’re set up to sync both ways, we recommend creating relevant accounts in Salesforce before your admin rolls out contact sync. Otherwise, if you don’t resolve unmatched Salesforce contacts before the next sync cycle, Lightning Sync removes the company from Microsoft or Google contacts.

#### See Also

- [Resolve Your Synced Contacts](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_unresolved_contacts.htm&release=264.0.0&type=5 "When contacts sync from your email app with Einstein Activity Capture, Lightning Sync, or Salesforce for Outlook, some contacts are automatically assigned to accounts based on their company. The rest are added to My Unresolved Items, where you can either assign contacts to Salesforce accounts or confirm that you want to leave them unassigned.")
- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")