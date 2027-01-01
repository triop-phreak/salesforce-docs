---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441b88695db556307d094e63f0e43ba495a863ef770e9106abedffc74586efed
title: Manage Access to a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyer_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 458b164cacdf785c21592cd9348647dc8fd2e1229cb796711341199cf1ef690c
description: Create buyer accounts directly from the Customer Workspace or use a business account or a person account to create buyers. Add the buyer account to a buyer group. Associate the buyer group with a store. The products and prices buyers can access in the store are determined by the entitlement policies assigned to the buyer group.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manage Access to a B2B Store

Create buyer accounts directly from the Customer Workspace or use a business account or a person account to create buyers. Add the buyer account to a buyer group. Associate the buyer group with a store. The products and prices buyers can access in the store are determined by the entitlement policies assigned to the buyer group.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Add a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_buyers.htm&release=264.0.0&type=5)**  
    You can add buyers in different ways. You can add a buyer from your Customer workspace or enable a business or person account.
- **[Add Accounts to a Buyer Group for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5)**  
    To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.
- **[Associate a Buyer Group with a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&release=264.0.0&type=5)**  
    Product prices and the products that buyers can access depend on the price books and the entitlement policies assigned to the buyer group. When you create a store, a default buyer group is assigned to the store.
- **[Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&release=264.0.0&type=5)**  
    Set the default billing and shipping addresses for buyer accounts.
- **[Grant Buyers Access to External Accounts for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buy_on_behalf.htm&release=264.0.0&type=5)**  
    An external account is an account for which the buyer isn’t a contact. You can grant a B2B buyer access to an external account by assigning them the Buyer Manager role. When shopping in a B2B store, the designated buyer can switch to an external account that they have access to. The buyer can purchase on behalf of that account or add and activate users, reset passwords, and view their shopping carts, depending on how you configure their privileges.
- **[Mass Enable Accounts as Buyer Accounts for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_mass_buyer_update.htm&release=264.0.0&type=5)**  
    Use any tool or mechanism that can create data inside of Salesforce—for example, Data Loader, Flow Builder, or the sObject API—to enable accounts as buyer accounts.