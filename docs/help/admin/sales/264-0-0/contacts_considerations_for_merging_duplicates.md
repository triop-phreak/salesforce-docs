---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78f8c1321ddf6ea6165f637d0364993b49320333aaec046a316c188c45f818f8
title: Considerations for Merging Duplicate Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_considerations_for_merging_duplicates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_considerations_for_merging_duplicates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e24843fccb6e297e6c78163ad38e492c7467b99cfbbd5e4b9eefdd95d4dd9cd
description: Keep these considerations in mind when you merge duplicate contact records.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Merging Duplicate Contacts

Keep these considerations in mind when you merge duplicate contact records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Primary Account

In Lightning Experience, you can merge contacts that have different primary accounts unless the contact is associated with a portal user. In Salesforce Classic, you can merge only contacts that have the same primary account. The primary account is the account listed in the Account Name field on the contact record.

## Data Privacy Preferences

When you merge duplicate leads or contacts, you also associate a data privacy record with the primary record. If you selected the option [to retain the most recently updated data privacy record](https://help.salesforce.com/s/articleView?id=sales.contacts_merge_retain_recent_privacy_record.htm&release=264.0.0&type=5 "Associate the most recently updated data privacy record whenever you merge duplicate leads and contacts.") for merging leads and contacts, we associate the correct record for you. Otherwise, we prompt you to select the one you want to retain for the records you merge.

## Redundant Relationships

If you try to merge contacts that are indirectly related to the same account, Salesforce displays a message suggesting that you remove the redundant relationship. On contact records, indirect relationships are managed from the Related Accounts related list.

## Contact Roles

When contacts are merged, contact roles on non-master contacts lose their status as the primary contact.

## Portal Users

When you use Lightning Experience to merge contacts associated with portal users, the portal user status isn’t shown during merging. The merged record retains the portal user status of the primary record. When you use Salesforce Classic to merge contacts associated with portal users, the portal user status is shown during merging. You choose the portal status you want to retain in the merged record. In both Lightning Experience and Salesforce Classic, the primary contact must be associated with a portal user. The merged contact retains the portal user status of the primary contact. If a non-master contact is associated with a portal user, that user is deactivated.

## Campaigns

When duplicate contacts that are members of different campaigns are merged, Salesforce retains the Member Status Updated date for each campaign the merged contact is a member of.

## Related Items, Chatter Feeds, and Attachments

When duplicate records are related to items such as campaigns or activities, Salesforce relates the items to the merged record, with some exceptions. Chatter feeds are retained from the primary record only. Salesforce Files attached in the Chatter feed or Files related list are retained in the merged record.

## Hidden and Read-Only Fields

Salesforce retains any data in hidden or read-only fields, such as sharing settings from the primary record. Hidden fields aren’t shown while you merge. A merged record retains the Created By user and Created Date from the oldest record merged, regardless of which record is the primary. The record shows the merge date as the Last Modified By date.

## Non-Master Contacts

The non-master contacts are moved to the Recycle Bin.

#### See Also

- [Merge Duplicate Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_merge.htm&release=264.0.0&type=5 "Keep your records clean and free of duplicates so you can reach more customers and maintain better relationships with them.")
- [Retain Recently Updated Data Privacy Records for Merged Leads and Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_merge_retain_recent_privacy_record.htm&release=264.0.0&type=5 "Associate the most recently updated data privacy record whenever you merge duplicate leads and contacts.")