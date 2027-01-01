---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 705be5702fe6f12ced8618036f1bc0de28c904472e484092e5eb9d902b8d25ea
title: Person Account Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_sync_pa.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_pa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 621460ac2a33799e180c14eeae67871a659c13e3bae7fc3d46299778c7939941
description: Learn how and when Lightning Sync syncs person account details between Google Contacts or Microsoft® contacts and Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Person Account Sync

Learn how and when Lightning Sync syncs person account details between Google Contacts or Microsoft® contacts and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

If you use person accounts, your admin can keep data on customers and prospects in sync between Salesforce and your Google or Microsoft contacts. That way, you no longer have to maintain contact records in two systems.

Here’s how it works. If admins enable person accounts in Salesforce, your person accounts match and sync with your Google Contacts or Microsoft contacts.

If you’re set up to sync person accounts both ways, from Google to Salesforce, or from Exchange to Salesforce, create person accounts in Salesforce only. That’s because Google Contacts and Microsoft applications like Outlook don’t have person accounts, so new contacts created from those applications sync to Salesforce as contacts instead. So creating person accounts from Salesforce only keeps your company’s contact and prospect data neat and tidy for your colleagues.

To match person accounts and contacts, Lightning Sync compares the Salesforce First Name and Last Name fields to the Google or Outlook Company field. After person accounts are matched for sync, changes to First Name, Last Name, and Company don’t sync between applications.

Other than the explicitly stated differences, person accounts sync like contacts do. See [Contact Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_overview.htm&release=264.0.0&type=5 "If you’re set up for Lightning Sync, learn about how we match your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t resolve a match, and how often items sync between applications.").