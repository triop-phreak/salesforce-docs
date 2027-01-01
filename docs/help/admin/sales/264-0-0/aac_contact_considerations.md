---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 836ce43d7bfb039fa3902e92bf309071d092aef5218af9a52efed5dffd51a3c1
title: Guidelines for Using Contacts with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_contact_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_contact_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5828ada53e5ddc714c63eb1716a966d4e739acef3153c04f3acb64ff60e4a0d3
description: Make sure you understand how Einstein Activity Capture works with contacts.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Using Contacts with Einstein Activity Capture

Make sure you understand how Einstein Activity Capture works with contacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## General

- When contacts move from the connected account to Salesforce, they become Salesforce records and are available in standard reporting and Salesforce platform capabilities. See [How Einstein Activity Capture Works](https://help.salesforce.com/s/articleView?id=sales.aac_how_it_works.htm&release=264.0.0&type=5 "Einstein Activity Capture captures or syncs email and event data, including participants, from the connected Microsoft or Google account and stores it in Salesforce. Understand at a high-level the relationship between your Microsoft or Google account data and how it connects to and powers your Salesforce data and features.").
- When setting contact sync filter conditions, formula fields and custom fields aren’t supported. See [Filters for Contact Sync](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_filters.htm&release=264.0.0&type=5 "With contact sync filters, you can select which contacts sync from Salesforce to your users’ Microsoft or Google applications.Learn about how sync filters work differently, depending on how they’re set.").
- When setting contact record ownership filters conditions, select the Contacts Users Own option for the best experience. That way, your users can focus on the contacts that are most important to them.
- Use folders or groups to control which contacts sync. See [Preparing to Sync Contacts with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_prepare.htm&release=264.0.0&type=5 "If your Salesforce admin configured Einstein Activity Capture to sync contacts, review our suggestions for making sure it works the way you want.").
- If you’re set up to sync from your connected account to Salesforce or both ways, to prevent unresolved contacts, we recommend creating related records in Salesforce before turning on contact sync.
- Einstein Activity Capture can sync up to 50,000 contacts per user. An additional nonsyncing contact is picked up for sync only when one of the 50,000 stops syncing. A contact stops syncing if it’s deleted or if a contact sync issue occurs.
- In your connected account, if you delete a contact and then restore it, that contact starts syncing approximately 24 hours after restoration.
- Some factors can impact sync wait time, such as when:
    - Many users are set up to start syncing around the same time.
    - Sync is pending for a significant number of contacts.

## Unresolved Contacts

Sometimes Einstein Activity Capture can’t match contacts or accounts. When that happens, Einstein Activity Capture lists those records on the Unresolved Items page in your personal settings.

To match unresolved contacts, Salesforce determines whether to sync the Microsoft or Google contact to a Salesforce contact or to create a contact. Or you can update the Salesforce contact with the information required to find a match, such as first name, last name, company name, or email address.

If you don’t resolve unmatched Salesforce contacts before the next sync cycle, Einstein Activity Capture removes the company name from Microsoft or Google contacts.

## Sync Conflicts

If an update you made in Salesforce didn’t sync to your connected account, you could have experienced a sync conflict. Sync conflicts can occur when at least one of these conditions is true.

- You’re set up to sync contacts both ways.
- You, another user with access, or an automated action updates the contact in your external application and Salesforce before Einstein Activity Capture syncs the change.

If a sync conflict occurs, Einstein Activity Capture gives preference to the contact in your connected account. If automatic mass contact updates are made from your connected account or Salesforce, you’re likely to experience sync conflicts more often. Companies usually make mass contact updates when admins or developers set up automation or create custom API calls to create or update Salesforce, Microsoft, or Google contacts.

## Deleting Synced Contacts

When you delete a synced contact in Salesforce or your connected account, the contact isn’t automatically removed from the other application. To avoid duplicate contacts and contact re-creation, make sure you delete synced contacts properly. How you delete a synced contact depends on your contact sync configuration. In some cases, users can’t delete synced contacts.

If you’re set up to sync from Salesforce to a connected account, delete the contact from Salesforce.

If you’re set up to sync from a connected account to Salesforce or to sync both ways, how you delete a synced contact depends on your event sync settings.

- To delete a contact when the Sync private events setting is turned off, mark the contact as private in your connected account and delete it from Salesforce.
- To delete a contact when the Sync private events setting is turned on, delete the contact from Salesforce and your connected account. If you’re set up to sync with the All Contacts contact filter, make sure your admin deletes the contact from all users’ connected accounts.

When you use the Sync Contacts Users Follow in Chatter contact filter, you can’t delete a synced contact if at least one user follows the contact in Chatter.

#### See Also

- [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&release=264.0.0&type=5 "Einstein Activity Capture reduces manual data entry and provides a complete view of your relationship history. Connect your Microsoft or Google account to Salesforce to capture emails and calendar events and relate them to your sales records automatically. Manage your privacy settings to control how activity data appears to teammates while ensuring customer interactions remain current.")
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&release=264.0.0&type=5 "Eliminate manual data entry and transform a list of engagements into action. Einstein Activity Capture syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Einstein Activity Capture gives your team and AI agents the critical context needed to make their next move.")
- [Guidelines for Filtering Contacts](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_filters.htm&release=264.0.0&type=5 "With contact sync filters, you can select which contacts sync from Salesforce to your users’ Microsoft or Google applications.Learn about how sync filters work differently, depending on how they’re set.")