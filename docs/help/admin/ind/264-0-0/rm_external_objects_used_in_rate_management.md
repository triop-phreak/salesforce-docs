---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2741b2ec7bfd8a896ac0e30c9fbda0a320b6c9d7268eecda3c93e44ecaa67037
title: External Objects Used in Rate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_external_objects_used_in_rate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_external_objects_used_in_rate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5412901828e07eda2d55224cacc364b962ee881d9bd6afec4e5eba4036a8d89d
description: Rate management is part of a larger suite of products under Revenue Cloud. Because these products are closely integrated, rate management uses several objects that belong to other products within Industries and Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# External Objects Used in Rate Management

Rate management is part of a larger suite of products under Revenue Cloud. Because these products are closely integrated, rate management uses several objects that belong to other products within Industries and Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Here’s the list of the external objects used in Rate Management and their descriptions.

 
| OBJECT | DESCRIPTION |
| --- | --- |
| Usage Resource | An entitlement or service that’s granted with the product sold to your customer. Typically, usage resources are consumables, such as data storage or computing power. Customers are charged based on the quantity that they use over the granted limit or specified period. |
| Product | Any item or service sold to your customer. To create products, see [Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&type=5&language=en_US). |
| Product Classification | A template that you use to create similar products. Typically, products that are based on a product classification inherit all attributes of the product classification. To create product classifications, see [Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&type=5&language=en_US). |
| Attribute Definition | A product has characteristics or properties known as attributes. You can use attributes to determine or calculate discounts. To create attributes, see [Dynamic Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&language=en_US). |
| Attribute Based Adjustment | An attribute-based discount for a product within a date range. See [Attribute Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&type=5&language=en_US). |
| Product Selling Model | Define how you sell your products through product selling models. You can sell products one time or through subscription plans. To create a product selling model, see [Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&type=5&language=en_US). |
| Unit of Measure Class | A standard unit of measure dimension, such as currency, volume, or length. |
| Unit of Measure | A unit of measure that rates are defined in, such as USD or EUR. |
| Price Book | A list of products and their prices. See [Manage Price Books](https://help.salesforce.com/s/articleView?id=sales.pricebooks_landing_page.htm&type=5&language=en_US). |

To view the list of objects that rate management supports, see the Rate Management object documentation.

In addition to other Industries and Revenue Cloud objects, Rate Management relies on the use of decision tables. Decision tables are complex lookup tables that read business rules with multiple inputs and return multiple outputs. See [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).