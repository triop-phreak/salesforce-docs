---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a5d07be7ecb73d65ee08de765634d6d0ab433fc869865f8cebeb8ef329eb69
title: Master Data Management for Consumer Goods Cloud (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_master_data_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_master_data_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db723ac25b4b97ed1b6ec7a50b09bcbb7c833a09592abf9f6f3c5ffa037b7e68
description: Master data is a combination of legacy data and manually entered and maintained new data. Master data is the foundation of business processes and comprises business rules and functions for users, customers, regions, products, and organizational elements. Managing master data ensures consistency and control by providing processes to collect, aggregate, match, consolidate, quality-assure, and distribute data.
products:
  - Consumer Goods
release: "264"
---
# Master Data Management for Consumer Goods Cloud (Enhanced Model)

Master data is a combination of legacy data and manually entered and maintained new data. Master data is the foundation of business processes and comprises business rules and functions for users, customers, regions, products, and organizational elements. Managing master data ensures consistency and control by providing processes to collect, aggregate, match, consolidate, quality-assure, and distribute data.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

- **[Customer Master Data Management (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_customer_data_management.htm&release=264.0.0&type=5)**  
    Use the Customer module to centrally create and monitor customer data, such as address, communication channels, contact partners, store opening hours, and point of sale, and avoid redundancy. For example, update all address data records of a customer by updating the address only one time in the Customer module. Or, add customer-specific conditions to a customer by using condition templates. Use store classification attributes and customers' trade org hierarchy for business processes such as strategic visit planning.
- **[Product Master Data Management (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_product_management.htm&release=264.0.0&type=5)**  
    Manage finished products, bill of materials, advertising material, or competitor products by using product master data. Provide manufacturers a full view of a product's portfolio by organizing products in a hierarchy of product groups, such as categories, subcategories, or brands.
- **[Sales Rep Management for Retail Execution (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_sales_rep_management.htm&release=264.0.0&type=5)**  
    Define a team structure to make sales users responsible for customers and to ensure that customer information is used for visit planning, visit execution, and team monitoring.
- **[Org Units and Org Unit Hierarchy Management (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_org_units.htm&release=264.0.0&type=5)**  
    Use org units to build organization structures based on geographic territories or virtual divisions.
- **[Set Up Multi-Markets with Sales Orgs (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_admin_concept_sales_org.htm&release=264.0.0&type=5)**  
    Use multi-market management in Consumer Goods Cloud (CG Cloud) to filter data, business processes, and configurations within a Salesforce org by market and avoid creating multiple Salesforce orgs for each market. Multi-market management supports a global template approach within an org by setting up sales organizations within a Salesforce org. Multi-market management supports only processes that are based on the CG Cloud Enhanced Model, such as advanced visits, advanced orders, sales folders, and advanced promotions. Multi-market isn’t supported out-of-the-box for retail stores, assessment tasks, action plans, or retail store KPIs.