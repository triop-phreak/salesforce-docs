---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf060b425f48a331313f864e50d84b7d1bd58fa986b78e67da91a2b59c4e84e8
title: Manage Product Assortments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_manage_product_assortments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_manage_product_assortments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8833f380c17ba3dc3139d7f8d8db7113321afae11d286aa0517d5681f47b9b4
description: If you use the Consumer Goods Winter ’22 data model or earlier, you can only create an assortment, add products to an assortment, and associate the assortment with a store. When an assortment is associated with a store, it’s referred to as store assortment. Products from a store assortment are available to order when an order is created for the store. We recommend that you associate an assortment at the store group level. If you have an assortment at the store group level and another assortment at the store level, the store level assortment takes precedence.
products:
  - Consumer Goods
release: "264"
---
# Manage Product Assortments

If you use the Consumer Goods Winter ’22 data model or earlier, you can only create an assortment, add products to an assortment, and associate the assortment with a store. When an assortment is associated with a store, it’s referred to as store assortment. Products from a store assortment are available to order when an order is created for the store. We recommend that you associate an assortment at the store group level. If you have an assortment at the store group level and another assortment at the store level, the store level assortment takes precedence.

- **[Create an Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_create_assortment.htm&release=264.0.0&type=5)**  
    An assortment is a group of products eligible for sale at a particular store, store group, or account. One assortment can have products from different categories.
- **[Associate an Assortment to a Store, a Store Group, or an Account](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assort_store.htm&release=264.0.0&type=5)**  
    As a best practice, associate an assortment to a store group level. If you have an assortment at store group level and another assortment at store level, the store level assortment takes precedence.
- **[Associate a Product to an Assortment](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_product_assort.htm&release=264.0.0&type=5)**  
    Associate multiple products to an assortment based on their selling capabilities. While associating a product to an assortment, you can even mark the top-selling products as favorites. You can also enter default quantities for products that are ordered in bulk.
- **[Add Product Categories to an Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_product_categories_to_the_assortment.htm&release=264.0.0&type=5)**  
    You can add one or more categories to product assortment lists. Ensure that the categories are from the same sales org as the product assortment template. Only one product assortment list can exist for each customer-category combination.