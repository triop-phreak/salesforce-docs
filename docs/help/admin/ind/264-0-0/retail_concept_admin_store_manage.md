---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 110051f7bcd2fed141a4abf495909fd12169a3abc5438e40949d41e6d7b373f7
title: Manage Your Stores Efficiently
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_store_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_store_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3017e4efda379652de5b1f39f9a548f12301718032a9f079c25f7a55a2e6f784
description: Simplify the way you track stores, in-store locations, and the products sold in these stores by grouping. Managing large numbers of individual stores, in-store locations, and products can be time consuming and confusing. It’s hard to track which products are sold in which stores and where products are placed in each store. Grouping creates smaller numbers of store groups, in-store location categories, and assortments, making it easy to manage.
products:
  - Consumer Goods
release: "264"
---
# Manage Your Stores Efficiently

Simplify the way you track stores, in-store locations, and the products sold in these stores by grouping. Managing large numbers of individual stores, in-store locations, and products can be time consuming and confusing. It’s hard to track which products are sold in which stores and where products are placed in each store. Grouping creates smaller numbers of store groups, in-store location categories, and assortments, making it easy to manage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[Create a Location](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_locations.htm&release=264.0.0&type=5)**  
    Location is the physical addresses of the places where your stores operate.
- **[Create a Retail Store Group](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_storegroup_create.htm&release=264.0.0&type=5)**  
    A group of similar retail stores. You can group stores based on similarities such as store size, store location, and the products sold in the stores.
- **[Create a Retail Store](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_retailstore.htm&release=264.0.0&type=5)**  
    A store is a place of business open to the public whose primary purpose is to sell retail goods or services onsite. This definition includes showrooms, kiosks, pop-ups, and other temporary locations. The store can be leased, owned, and operated by you or through an affiliate. Create retail store records for store locations. You can then create visits for the stores and assign them to field reps. All store-related visit and order records are available on the store’s related list.
- **[Associate a Retail Store to Retail Store Groups](https://help.salesforce.com/s/articleView?id=ind.cg_task_add_rs_rsp.htm&release=264.0.0&type=5)**  
    You can associate one retail store with multiple retail store groups. The store automatically inherits the key performance indicators (KPIs) from all the retail store groups. Also, you can associate one retail store group with multiple retail stores.
- **[Create an In-Store Location Category](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_in-store_loc_cat.htm&release=264.0.0&type=5)**  
    You can create an in-store location category to group similar in-store locations across a store group. For example, create an in-store location category of Back Rooms. You can then map all back rooms across a store group to the Back Rooms in-store location category.
- **[Create an In-Store Location](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_in-store_create.htm&release=264.0.0&type=5)**  
    An aisle, a shelf, a payment counter, back room, or some other location within a store layout. You can create an in-store location category to group similar in-store locations.
- **[Create Products for Base Model](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_create_products.htm&release=264.0.0&type=5)**  
    Define and configure product records in the Consumer Goods Cloud Base Model. Defining basic product attributes is necessary for retail execution, sales planning, and analytical insights across the platform. You can either create one product at a time in the application or import high-volume product information using Data Loader.
- **[Associate a Product with a Store](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_prod_store.htm&release=264.0.0&type=5)**  
    Associate products with stores to easily track products sold at a specific store. You can mark the top-selling products as favorites and also enter a display order for each product. Display order determines the sequence of products whose assessment indicators are to be captured when performing a task. When account hierarchy for products is enabled, the products that are assigned to a retail store parent account are automatically available to all stores in that account hierarchy. Besides retail store, you can assign products to an account, or a retail store group.
- **[Create a Product Category](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_prodcat_create.htm&release=264.0.0&type=5)**  
    Group products into product categories based on physical attributes or specific purposes. A product category groups products at the highest level of the product hierarchy and dictates the visibility of products in an account plan and in advanced promotions. A Key Account Manager can create promotions and assortments by product categories.
- **[Assign a Product to a Product Category](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_prod_prodcat.htm&release=264.0.0&type=5)**  
    You can assign a product to multiple product categories.