---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a6b11569bd363a221c3a911d5420da7ca5938afa2fce3ab5bf308e2b0c4148
title: Add Accounts to a Buyer Group for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_add_buyer_accounts_to_buyer_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f8ec781316fc8ed3af8a35d2ba7c05849c16eb68f1daad45e6638a47a6b0e6
description: To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Accounts to a Buyer Group for a B2B Store

To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Unassigning an account assigned to a buyer group by another user requires the Modify All Data on Buyer Group permission.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Customers** | **Buyer Groups**.
3. Click **New**.
4. Enter a name and description.
5. For **Role**, select Account Based.
6. Click **Save**.
7. On the Related tab, next to Buyer Group Members, click **Assign**.
8. Select the accounts that you want to add to the buyer group.
9. Click **Assign**.

#### See Also

- [Configure a Business Account as a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&release=264.0.0&type=5 "Create a business account and then enable it as a buyer account. Add contacts to the buyer account and enable the contacts as customer users.")
- [Associate a Buyer Group with a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&release=264.0.0&type=5 "Product prices and the products that buyers can access depend on the price books and the entitlement policies assigned to the buyer group. When you create a store, a default buyer group is assigned to the store.")
- [Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&release=264.0.0&type=5 "Set the default billing and shipping addresses for buyer accounts.")
- [Create a Buyer Group Based on a Data Segment](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_segment_based_buyer_group.htm&release=264.0.0&type=5 "Personalize your customers’ shopping experience by combining the power of Data 360 segments and Commerce buyer groups. Build a targeted customer group using Data 360 segments and associate it with a Commerce buyer group. You can then deliver personalized promotions and content that directly caters to customer needs and interests.")
- [Configure Markets for Your Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_markets.htm&release=264.0.0&type=5 "Use one B2B store to segment customers into markets based on their locale. When you create a market, assign a price book, an entitlement policy, a currency, ship-to countries, and the locales that it supports. After you create a market, you can also assign a promotion.")