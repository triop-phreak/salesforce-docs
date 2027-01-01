---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c23fce525a562e92c092ef341667ccf9a6a1555ccdf60ece58413627979d6358
title: How Email Address Changes Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_email_address_changes_sync_to_pardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_email_address_changes_sync_to_pardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9428779f7b6515e3870d1d2aff614b6e26f3ebed613fcd4c873c3e9c2d8dd8c2
description: When you change a contact or lead email address in Salesforce, it can sync the new address to the corresponding prospect record in Account Engagement. This functionality is useful if your sales team updates email addresses manually or via a data append service, or if you merge lead records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Email Address Changes Sync

When you change a contact or lead email address in Salesforce, it can sync the new address to the corresponding prospect record in Account Engagement. This functionality is useful if your sales team updates email addresses manually or via a data append service, or if you merge lead records.

Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note This behavior is the default for business units that allow multiple prospects with the same email address. If your account doesn’t allow multiple prospects with the same email address, you must enable **Automatically change emails in Pardot** to reflect changes in Salesforce.

The following scenarios apply only if you have enabled the **Automatically change emails in Pardot to reflect changes in Salesforce** setting. If **Automatically delete or merge prospects if the corresponding records in Salesforce are deleted or merged** is enabled, email changes sync differently.

For these scenarios to function properly, don’t force sync prospects. Clicking **Send To Pardot** after manually updating the email address in Salesforce creates an extra prospect record. Instead, allow the standard sync process to happen.

If you create a contact or lead without an email address, a prospect is created if you add an email address later.

If a prospect with a matching email address exists in Account Engagement or is created later, it syncs with the matching lead or contact in Salesforce.

## Scenarios

  
| Scenario | Action | Result |
| --- | --- | --- |
| **CRM**: a@a.com **Account Engagement**: a@a.com | CRM updated to b@b.com | Account Engagement prospect changes to b@b.com. |
| **CRM**: a@a.com **Account Engagement**: a@a.com | Account Engagement updated to b@b.com | New CRM record created for b@b.com. |
| **CRM**: a@a.com **Account Engagement**: a@a.com **Account Engagement**: b@b.com | CRM updated to b@b.com | Account Engagement a@a.com discovers that the CRM entry changed to an email that exists in Account Engagement. Because this record can’t change emails, it’s flagged to not recreate in the CRM. |
| **CRM**: a@a.com **CRM**: a@a.com **Account Engagement**: a@a.com | One of the two CRM records updated to b@b.com | Account Engagement switches primary sync records and syncs with the alternate a@a.com record. The email addresses don’t change as long as an existing lead or contact record with the old email address still exists. |
| **CRM**: a@a.com **Account Engagement**: a@a.com | Email deleted from CRM record | Account Engagement marks the prospect \[\[crm\_deleted\]\] to indicate that the sync has been stopped. |

  
| Scenario | Action | Result |
| --- | --- | --- |
| **CRM**: a@a.com **CRM**: b@b.com **Account Engagement**: a@a.com | The two CRM records are merged—a@a.com is now the primary record and adopts b@b.com as the email address. | During the CRM sync, the Account Engagement prospect email address changes from a@a.com to b@b.com. |
| **CRM**: a@a.com **CRM**: b@b.com **Account Engagement**: a@a.com | The two CRM records are merged—b@b.com is now the primary record and adopts a@a.com as the email address. | During the CRM sync, Account Engagement switches to sync with the new a@a.com email address. |
| **CRM**: a@a.com **CRM**: b@b.com **Account Engagement**: a@a.com | The two CRM records are merged—b@b.com is now the primary record and adopts b@b.com as the email address. | During the CRM sync, Account Engagement finds that a@a.com was deleted and flags the Account Engagement record to not recreate in the CRM. |