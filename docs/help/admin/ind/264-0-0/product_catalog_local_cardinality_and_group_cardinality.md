---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17bfde8668316516a3b7c84231a0e98eafe8c96f196d4e6ed675975032627ee7
title: Define Quantity Limits for Bundled Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_local_cardinality_and_group_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality_and_group_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e11f30064affcb6e3a4767ad55c4e60121b6d402f530602c9b6da953ad49ad1
description: For bundled products businesses can limit, or require, the quantity of items purchased. For example, an airline that offers up to two companion fares for each frequent flyer customer. In Product Catalog Management, use local and group cardinality to create these quantity limitation rules.
products:
  - Revenue Cloud
release: "264"
---
# Define Quantity Limits for Bundled Products

For bundled products businesses can limit, or require, the quantity of items purchased. For example, an airline that offers up to two companion fares for each frequent flyer customer. In Product Catalog Management, use local and group cardinality to create these quantity limitation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Local Cardinality

Local cardinality defines if a product component or products based on a product classification component are required, are included in the bundle by default, and whether their quantities can be changed. When the quantity can be changed, use local cardinality to define the default, minimum and maximum quantities of the product that are allowed in the product bundle.

Consider a scenario where you want to allow users to purchase up to two double beds. In this case, define the local cardinality with the minimum quantity as 1, the maximum quantity as 2, and the default quantity as 1. With this cardinality, if users enter quantity 3, they’re notified that they can add only up to two beds.

## Group Cardinality

Group cardinality defines the minimum and maximum number of child components that users can add at run time. You can add a nested child group, a product classification, or multiple product components to a root group.

Consider a scenario where you have a group of 4 types of beds and you want to allow users to select a minimum of 1 bed and a maximum of 3 beds. In this case, define the group cardinality with the minimum components as 1 and the maximum components as 3.

- **[Manage Local Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_local_cardinality.htm&release=264.0.0&type=5)**  
    Use local cardinality to define if a product component or products based on a product classification are required, are included in the bundle by default, whether their quantities can be changed, and what the minimum and maximum quantities are.
- **[Manage Group Cardinality](https://help.salesforce.com/s/articleView?id=ind.product_catalog_group_cardinality.htm&release=264.0.0&type=5)**  
    Bundled products are grouped under product groups. You can control the number of components that can be added to the bundle hierarchy in the runtime through product group cardinality.