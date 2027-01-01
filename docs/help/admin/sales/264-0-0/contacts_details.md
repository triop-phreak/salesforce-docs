---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8670e702e42dafb84008964fa5e2dc344e7ed914ed285236a6800f14d3b102d9
title: Considerations for Changing the Account for Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad2816bccc7295d22cb244ddc7335f55866c40f5a3e4186c4c54291d2c7d2d4
description: Consider key points before changing the account that’s associated with a contact.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Changing the Account for Contacts

Consider key points before changing the account that’s associated with a contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note If the contact has a parent account, and the organization-wide default is Controlled by Parent, Edit access on the account is required to edit the contact.

- If any of the following are true, you can change the account that’s associated with a contact.
    
    - You have access to the contact, and you’re the owner of the target account or the manager of the owner in the role hierarchy.
    - You’re the owner of the contact, or you have access to the contact, and you have access to the target account.
    - You’re an admin.
    
    If you don’t meet any of these conditions, contact your admin to change the associated account.
- If you change the Account Name field:
    - Cases and opportunities that are associated with the contact remain associated with the previous account and don’t roll up to the new account.
    - New cases and opportunities that are created for the contact are associated with the new account.
- If the contact’s associated account is enabled for Experience Cloud sites, to change the account to an account that’s not yet enabled for Experience Cloud sites, you must have either the Manage External Users or Manage Users permission. To change the contact’s associated account to an account that’s already enabled for Experience Cloud sites, you must have either the Manage External Users, Manage Users, or Manage Roles permission.

#### See Also

- [Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_overview.htm&release=264.0.0&type=5 "Use contacts to store information about the people you do business with. Contacts are most often associated with an account, but can also be associated with other records such as opportunities. Contacts are even more useful when you enable Contacts to Multiple Accounts, add hierarchy information, and customize sharing settings.")
- [Share Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_sharing.htm&release=264.0.0&type=5 "Share contacts with other users to make it easier to collaborate within your sales team.")