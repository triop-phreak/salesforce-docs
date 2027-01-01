---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b055e6d78e3830db2aebb49b429df6b019640ade977982a2fee47f155255b9e6
title: Categorize Products for Discoverability in Your B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_categories_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_categories_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb6dc5e64c9cafa1fdf592a60fc8ad1755c391a89386da5335b71afbc6d9212
description: Categories make products easier to discover in searches and through navigation. Build a category structure that shows product relationships and makes products easier to find. When you create a store, a default catalog with one Products category is assigned to the store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Categorize Products for Discoverability in Your B2B Stores

Categories make products easier to discover in searches and through navigation. Build a category structure that shows product relationships and makes products easier to find. When you create a store, a default catalog with one Products category is assigned to the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Build your category structure using these elements:

- Categories
- Filters
- Values

Map out your structure before you create it. Keep it as simple as possible without sacrificing product discoverability.

## Categories

A category represents the top-level classification of your products or services, for example, furniture, tools, and garden. You can create up to 15,000 categories, and up to five levels of categories and subcategories. You can also assign one of the categories as primary. A store uses the primary category to construct paths for breadcrumbs on the Product Detail page. When you create a category, you can choose whether to include it in menus and in which order it appears on the navigation menu and in filters.

You can assign a product to more than one category. For example, a buyer who navigates your store can find chairs and tables under both Furniture and Garden.

## Filters

A filter represents an attribute of a product in the category. For example, the chairs subcategory has filters for maker, style, and fabric. A filter is derived from the fields on a product record. You choose which product fields act as filters.

![Diagram of filters on a subcategory](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/categories_2.png)

## Values

A value describes a filter’s available options. For example, the chair fabric options include brocade, broadcloth, and leather. A value is derived from the fields on a product record. If a filter has values, the values appear under the parent filter on the results page.

![Diagram of values under a filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/categories_3.png)

#### See Also

- [Create Product Categories and Subcategories in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_categories_create.htm&release=264.0.0&type=5 "Organize products into categories and subcategories to enhance product discoverability. Providing a structure improves search and navigation, making it easier for customers to find what they’re looking for.")