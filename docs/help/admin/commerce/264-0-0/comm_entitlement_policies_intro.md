---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4a213e821102d7ede0cdb02f4930c46fb251c13ded924814ff8bad3c50ce72c
title: Entitlement Policies for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_entitlement_policies_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74749e06da34a942cdec3568305e4dc6adbf5d238508d6ae2196bed21b1154f7
description: Entitlement policies make it easy to manage buyer groups and products. You can use entitlement policies to decide which products a buyer group can see, and whether the buyers can see the product prices. When you create a store, the system automatically creates a default buyer group and a default entitlement policy. You can create additional buyer groups and entitlement policies as needed.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Entitlement Policies for B2B Stores

Entitlement policies make it easy to manage buyer groups and products. You can use entitlement policies to decide which products a buyer group can see, and whether the buyers can see the product prices. When you create a store, the system automatically creates a default buyer group and a default entitlement policy. You can create additional buyer groups and entitlement policies as needed.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

By default, your B2B Commerce store uses entitlement policies to evaluate which products and product categories are available to a buyer group. However if you have thousands of products, preconfiguring entitlement policies can get challenging. If you've got a large number of products in your store, instead of using entitlement policies, consider using qualification and disqualification rules to define the visibility of products. See [Qualification Rules in Your B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_qualificationrules.htm&language=en_US).

- **[Create an Entitlement Policy](https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies.htm&release=264.0.0&type=5)**  
    Create an entitlement policy declaratively, through the Commerce app.
- **[View Your Store’s Buyer Groups and Entitlement Policies](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups_b2c.htm&release=264.0.0&type=5)**  
    Make sure that your customers have access to the correct products in your store by checking your buyer groups and associated entitlement policies. A B2B store can have multiple buyer groups and markets. You can also assign products to multiple entitlement policies and associate the policies to different buyer groups to determine which customers can access the products in the store.
- **[Delete an Entitlement Policy](https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_delete.htm&release=264.0.0&type=5)**  
    Disable or delete an entitlement policy through the Commerce app.