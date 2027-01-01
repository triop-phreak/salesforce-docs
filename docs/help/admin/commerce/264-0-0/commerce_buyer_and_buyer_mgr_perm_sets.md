---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf59f64f732ffcabc13e9a71f6cd713cf3001b300b945efb5eae41085952e9b3
title: Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/commerce_buyer_and_buyer_mgr_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.commerce_buyer_and_buyer_mgr_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f798e0abebf8ab51c201021b719600bd1ba6c5d44a7017a885b0b8736978d575
description: Manage access to your commerce store's features and data by using the preconfigured permission sets for buyers, buyer managers, and account switchers.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores

Manage access to your commerce store's features and data by using the preconfigured permission sets for buyers, buyer managers, and account switchers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

  
| Permission Set | Capabilities | Required Licenses |
| --- | --- | --- |
| Buyer | Access the store, view products and categories, add products to wishlists, and purchase products. | External Apps License or higher |
| Buyer Manager | Besides buyer capabilities, includes management of carts and orders of all buyers linked as effective accounts to the buyer manager’s account. Manage contacts and reports. | Customer Community Plus or higher |
| Account Switcher (Optional) | Allows buyers and buyer managers to switch between accounts. To create an account switcher permission set, clone the buyer or buyer manager permission set and add System Permissions. | Customer Community Plus or higher |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Users assigned to an account switcher permission set based on the buyer manager permission set can create, edit, and delete addresses on accounts they have access to. Users assigned to an account switcher permission set based on the buyer permission set have only read access to addresses on the other accounts.

If you don’t want to use the preconfigured buyer and buyer manager permission sets, we recommend that you clone the preconfigured sets and customize as necessary.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important In Organization-Wide Defaults, set the Default External Access for product records to Private for all commerce use cases. If this setting isn’t Private, and you have multiple stores or a mix of stores and other Experience Cloud sites, then authenticated users can use SOQL queries to discover all products including those they aren’t entitled to. However, they won’t see prices or be able to purchase. For stronger security, avoid granting object access at the profile level. Instead, use a permission set assigned only to buyers and buyer managers to control access to products and other commerce objects.

#### See Also

- [Manage Access to a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&release=264.0.0&type=5 "Create buyer accounts directly from the Customer Workspace or use a business account or a person account to create buyers. Add the buyer account to a buyer group. Associate the buyer group with a store. The products and prices buyers can access in the store are determined by the entitlement policies assigned to the buyer group.")