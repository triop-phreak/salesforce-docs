---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c23a7a76ef6891f902736e6a29e8061e142e7dedd236ef6f72c9daa1b431b1d
title: Access to a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ab7cde25a0ace3643e10e8c8587f1a6ea661045855f8fa7b8837ae5d6579c3b
description: Specify which profiles and permission sets can access a store. Create buyer accounts and assign them to buyer groups, or set up self-registration so that customers can create an account and log in on their own. You can also enable guest browsing to allow unauthenticated users to browse the store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Access to a B2B Store

Specify which profiles and permission sets can access a store. Create buyer accounts and assign them to buyer groups, or set up self-registration so that customers can create an account and log in on their own. You can also enable guest browsing to allow unauthenticated users to browse the store.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.commerce_buyer_and_buyer_mgr_perm_sets.htm&release=264.0.0&type=5)**  
    Manage access to your commerce store's features and data by using the preconfigured permission sets for buyers, buyer managers, and account switchers.
- **[Add Profiles and Permissions for B2B Store Community Members](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_comm_membership.htm&release=264.0.0&type=5)**  
    Specify which profiles and permission sets are members of the store community. Only users with profiles or permission sets that are part of a store’s community can access the store.
- **[Configure Self-Registration for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_self_registration.htm&release=264.0.0&type=5)**  
    When you enable self-registration, customers can create their own account and then log in to your store using that account instead of browsing as a guest.
- **[Secure Buyer Contact Updates with Two-Step Verification](https://help.salesforce.com/s/articleView?id=commerce.comm_two_factor_authentication.htm&release=264.0.0&type=5)**  
    Secure buyer contact updates for a B2B Store with one-time passcodes (OTP). If a shopper changes their email address or phone number, an OTP is first sent to their current email address to confirm their identity. A second OTP is then sent to the new email address or phone number to verify the change. This process ensures that only authorized shoppers can update their contact details.
- **[Manage Access to a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_access.htm&release=264.0.0&type=5)**  
    Create buyer accounts directly from the Customer Workspace or use a business account or a person account to create buyers. Add the buyer account to a buyer group. Associate the buyer group with a store. The products and prices buyers can access in the store are determined by the entitlement policies assigned to the buyer group.
- **[Manage Guest Access to a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_config_guest_browsing.htm&release=264.0.0&type=5)**  
    A guest is someone who isn’t logged in to your store as an authenticated customer. Depending on the level of access that you provide, guests can browse your store, add products to their cart, and place orders.
- **[Buyer Group Extension](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_group_extensibility.htm&release=264.0.0&type=5)**  
    Dynamically assign buyers to buyer groups for a B2B store by using a custom Apex logics. Review the considerations to understand the factors that influence how these assignments take place in your store.