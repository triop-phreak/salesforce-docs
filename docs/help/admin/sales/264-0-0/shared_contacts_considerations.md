---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23aad6460cbd7eb57f2f3fb53dc91004509711f9cc8a29155bc3de93c59a2f06
title: Considerations for Relating a Contact to Multiple Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/shared_contacts_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.shared_contacts_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a851691c5626f15eb950f64fc88939772fba9e76f2687f00f646e6951a601d
description: Get familiar with tips, tricks, and potential pitfalls before you relate a contact to more than one account.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Relating a Contact to Multiple Accounts

Get familiar with tips, tricks, and potential pitfalls before you relate a contact to more than one account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## General

- Contacts to Multiple Accounts is enabled via Setup and not via the Metadata API.
- The account in the Account Name field on a contact record is the contact’s _primary_ account. The relationship between the contact and its primary account is a _direct_ relationship. All other accounts that are related to the contact are _indirect_ relationships.
- Disabling Contacts to Multiple Accounts deletes all indirect account-contact relationships. Associations between a contact and its primary account remain.
- To remove a direct relationship between a contact and an account, change the contact’s primary account or delete the contact.
- Most features continue to reference a contact’s primary account. For example, duplicate management uses the primary account when comparing records. For that reason, indirect account–contact relationships can’t be included in the matching criteria used to find duplicate records.
- Indirect contacts aren’t available in reports run from an Account & Contact standard report type.
- You can import account–contact relationships with the Data Loader but not with the Data Import Wizard.
- In Lightning Experience and the Salesforce mobile app, the Add to Campaign action isn’t available on items in the Related Contacts related list on account records. To see the full related list and access the Add to Campaign mass action, click **View All**.
- If the Require permission to view record names in lookup fields setting is enabled, users don’t see names of related accounts that they don’t have access to in lookup fields. To show the data, give users read access to the record or the View All Lookup Record Names permission. See [Require Permission to View Record Names in Lookup Fields](https://help.salesforce.com/articleView?id=platform.security_sharing_require_permission_lookup.htm&type=5&language=en_US).
- You can create Experience Cloud site users from Contacts to Multiple Accounts. To grant access to their records, configure a sharing set.

## Account Contact Relationships

- All direct contacts appear in the account record’s Related Contacts related list. But it’s possible that your admin removed the Contacts related list from your page layouts.
- When you have access to a particular account, the related contacts that you have Read access to appear in the Related Contacts related lists. When you have access to a particular contact, all related accounts appear in the Related Accounts related list. You can open the ones to which you have Read access.
- When creating indirect relationships between accounts and contacts, the contact must have a primary account—it can’t be a private contact.
- You can’t create a contact from the Account Contact Relationship detail page.
- Changing a contact’s primary account can trigger a workflow rule that changes the primary account to something else. In that event, Salesforce saves the relationship between the contact and the account you selected as an indirect relationship. Your admin controls the settings for saving previous relationships.
- Some lists of most recently used items (such as a contact lookup field) only show direct relationships.
- When you remove indirect relationships, they’re deleted and can’t be restored from the Recycle Bin.
- If you delete a direct relationship, indirect relationships are removed. In this case, if the direct relationship is restored, the indirect relationship is also restored.
- When Contacts to Multiple Accounts is enabled, an Account Contact Relationship record is created for each contact with a primary account, and for each person account.

## Merging

- If you try to merge contacts that are indirectly related to the same account, an error message instructs you to remove the duplicate relationship. The same is true when merging accounts that are indirectly related to the same contact. The error message includes which account–contact relationships prevent the merge, regardless of whether you have access to the records. Without access to a record, you can’t navigate to it.
- When merging person accounts, indirect relationships with accounts and indirect relationships with contacts are evaluated separately. If you have conflicts with both, resolve the two errors separately.

## Microsoft Integration

- When syncing contacts between Salesforce and Microsoft Outlook, only the primary account relationship is synced.
- If you remove the account name from a contact in Outlook, the contact can’t sync to Salesforce if the contact has relationships to other accounts.

## Admin Settings

- What happens when you attempt to delete an account that includes direct contacts related to other accounts depends on what your admin has specified. You’re either blocked from deleting the account or allowed to delete the account. Deleting the account also deletes the account’s direct contacts, regardless of whether they have relationships to other accounts.
- When you change a contact’s primary account, Salesforce either deletes the previous account, or saves it as an indirect relationship. Your admin’s settings determine what happens to the previous account.
- Whether activities roll up to a contact’s parent account depends on what your admin specified in the activity settings.

## Account Contact Relationship Object

- The following custom field types aren’t supported.
    - Lookup relationship
    - Master-detail relationship
    - Roll-up summary
    - Text area (long)
    - Text area (rich)
- The following features and customizations aren’t supported.
    - Field history
    - Field sets
    - Approvals
    - Record types
    - Field label renaming
- Custom actions are supported, but with limitations.
    - Custom actions must be specific to the Account Contact Relationship object. Global actions aren’t supported.
    - You can create actions that update records or invoke Lightning components or Visualforce pages. However, you can’t create actions that create records.
    - You can’t create actions that send emails or log calls because the Account Contact Relationship object can’t have activities related to it.
    - You can’t override the default actions on the Account Contact Relationship object.
    - Only custom actions that are created on the Contact object can use the Account Contact Relationship object as a target object.
    - Chatter standard actions aren’t supported because the Account Contact Relationship object doesn’t have a Chatter feed.
- Custom buttons are supported, but a custom button on a list view can’t have a Visualforce page as the content source.

#### See Also

- [Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_overview.htm&release=264.0.0&type=5 "People often work with more than one company. A business owner might own more than one company or a consultant might work on behalf of multiple organizations. Relate a single contact to multiple accounts so you can easily track the relationships between people and businesses without creating duplicate records.")
- [Create and Edit Relationships Between Contacts and Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_create_and_edit.htm&release=264.0.0&type=5 "To easily track the relationships between people and the businesses they work with, relate a single contact record to multiple account records.")
- [Require Permission to View Record Names in Lookup Fields](https://help.salesforce.com/s/articleView?id=https://help.salesforce.com/s/articleView?id=platform.security_sharing_require_permission_lookup.htm&type=5&language=en_US)
- [Create a Sharing Set](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US)