---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f16d6f619a92e55eb10accfeb9af5c0780893815289cbfde867a6feb901fd3
title: Accounts and Contacts in Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e615da073a0c67179270b7cf3192ec434ca427f8e3508ecf650d44c68ec407f2
description: Use accounts to store information about customers or individuals you do business with. Use contacts to store information about the people you do business with. Contacts are associated with accounts, and each retail store in an account can have a different primary contact.
products:
  - Consumer Goods
release: "264"
---
# Accounts and Contacts in Retail Execution

Use accounts to store information about customers or individuals you do business with. Use contacts to store information about the people you do business with. Contacts are associated with accounts, and each retail store in an account can have a different primary contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions
              that have Consumer Goods Cloud enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

These objects in Retail Execution are associated with an account:

- Retail Store: A retail store must be associated with an account. You can group stores from different accounts to create a store group.
- Contact: A primary contact must be associated with an account. You can add or remove contacts for an account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note When you remove a contact from an account, you remove the relationship between the contact and the account. The contact still exists in the Salesforce org. For example, if a single contact is associated with multiple accounts, and you remove the contact's relationship with one account, the contact's relationship with the other accounts continues to exist.
- Promotions: General promotions can be associated with an account.
- Assortments: An assortment can be associated with an account. You can also associate an assortment to a store or a store group and not to an account.

#### See Also

- [Manage Accounts and Contacts](https://help.salesforce.com/s/articleView?id=sales.sales_core_manage_accounts_contacts.htm&type=5&language=en_US)