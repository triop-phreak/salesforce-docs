---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c05317456841fc0630468ae5fd98aad38e100cb92240ca68c6764ae4a63feaf4
title: Configure Point of Sale Digital Contracts for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_digital_contracts_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_digital_contracts_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aad3d069d804d7a8b60ec5bde882d42df55bdfd838c4d57091ee3c0dec5dab4
description: Map digital contracts to product attributes. When a cart item's attribute matches a configured value, the app requires contract signing at checkout.
products:
  - Commerce
release: "264"
---
# Configure Point of Sale Digital Contracts for Products

Map digital contracts to product attributes. When a cart item's attribute matches a configured value, the app requires contract signing at checkout.

Before you configure Digital Contracts:

- Create contract layouts. See [Manage Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_process.htm&release=264.0.0&type=5 "Learn how to create and publish layouts using the Point of Sale Layout Editor, including starting from a blank layout or a template, and managing live versions, drafts, and scheduling. Discover how to edit, save, publish, and restore layouts, ensuring your content is always up-to-date and tailored to your needs.").

1. In the Point of Sale CMS, go to **Store Management** | **Store Settings** | **Product**.
2. Edit **Digital Contract Configuration**.
3. Select a product attribute, such as CustomString 0.
4. Select a language.
5. Add a rule and specify an attribute value, such as "membership" or "reward".
6. Select the contract layout for this rule.
    
    When a product with this attribute value is added to the cart, this contract is required at checkout.
7. Repeat steps 5-6 to add more rules for different languages and attribute values.
8. Save your changes.

![The Digital Contract Configuration dialog in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_digital_contracts.png)

When a cart item's attribute matches a configured value, the POS app requires the mapped contract for signing at checkout.