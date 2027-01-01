---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da7c1c6fd27c408bb3c3d7ec0ea49499401d83b54dee1f3f91b57c423542602b
title: Create and Edit Relationships Between Contacts and Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/shared_contacts_create_and_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.shared_contacts_create_and_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b59f26e10bf0e3ebe57ffa17282d711190897036b648eceb8511066b601e39
description: To easily track the relationships between people and the businesses they work with, relate a single contact record to multiple account records.
products:
  - Sales Cloud
release: "264"
---
# Create and Edit Relationships Between Contacts and Accounts

To easily track the relationships between people and the businesses they work with, relate a single contact record to multiple account records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70302e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70302e82 ">To create, edit, or delete relationships between account and contacts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70302e82 ">Read on accounts and Edit on contacts</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70302e82 ">To view relationships between account and contacts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70302e82 ">Read on accounts and contacts</td>

          </tr>
        </tbody>
      </table>

 [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/resources-global/_corporate/images/play_btn.png) Watch a Demo](https://salesforce.vidyard.com/watch/EFDagZ9x2XWZnVgT7brfrn) (English only)

1. From an account record, use the Related Contacts related list to create or manage relationships between accounts and contacts or person accounts.
    1. Create a relationship by clicking **Add Relationship**.
    2. Edit an existing relationship by clicking **View Rel** (in Salesforce Classic) or **View Relationship** (in Lightning Experience). Then click **Edit Relationship**.
    3. Remove an existing relationship by clicking **Remove Relationship**. The relationship is deleted and can’t be restored from the Recycle Bin.
2. Fill in the account-contact relationship information.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note The Direct field indicates whether the account associated with the contact is the contact's primary account. The field is read only because it’s a system-generated field based on the Account Name field on the contact. To remove a direct relationship between a contact and an account, change the contact’s primary account or delete the contact. Person accounts always have indirect relationships to business accounts.
3. Save your changes.

To create and edit account and contact relationships from a contact or person account record, use the Related Accounts related list.

#### See Also

- [Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_overview.htm&release=264.0.0&type=5 "People often work with more than one company. A business owner might own more than one company or a consultant might work on behalf of multiple organizations. Relate a single contact to multiple accounts so you can easily track the relationships between people and businesses without creating duplicate records.")
- [Considerations for Relating a Contact to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_considerations.htm&release=264.0.0&type=5 "Get familiar with tips, tricks, and potential pitfalls before you relate a contact to more than one account.")
- [Account Contact Relationship Fields](https://help.salesforce.com/s/articleView?id=sales.account_contact_relationship_fields.htm&release=264.0.0&type=5 "Contacts to Multiple Accounts lets you associate a single contact to multiple accounts through the Account Contact Relationship object. Your page layout and field-level security settings determine which fields are visible and editable.")