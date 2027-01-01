---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0fdca2d0415ac2de27c60665d53f97af2b484cf07442d9485f46925cb25df8
title: Create Product Variants in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_product_variants_in_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_product_variants_in_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec3fc8e4edb9c056338b28ec31360350b5d2794809fe6c5117284706b6cd188
description: Use product variants to group related products that share a common identity but differ by specific characteristics. Instead of creating separate, disconnected entries in your catalog for every minor difference, variants help you organize these options logically under a single umbrella record.
products:
  - Revenue Cloud
release: "264"
---
# Create Product Variants in Revenue Cloud

Use product variants to group related products that share a common identity but differ by specific characteristics. Instead of creating separate, disconnected entries in your catalog for every minor difference, variants help you organize these options logically under a single umbrella record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

## Why Use Product Variants?

Managing a complex product catalog is overwhelming. Product variants offer several key benefits.

- Streamlined catalog management: Avoid cluttering your catalog with hundreds of standalone entries. You can manage shared details in one place, such as the product descriptions or core features.
- Accurate tracking and quoting: Every distinct variation maintains its own unique stock keeping unit (SKU) to ensure precise tracking for inventory, pricing, quoting, and revenue recognition.
- Simplifed buyer experience: Users can configure a product by selecting the required options from a single interface, rather than searching through a massive catalog for a specific product.

## Primary Components

A product variant structure consists of four primary components.

![Primary components of product variants](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_product_variant2.png)

- Variation Parent: The overarching record that groups the variations together. Variation parent is a structural template that holds shared information. A variation parent can’t be purchased. It only serves to organize its children.
- Attributes: The defining characteristics that distinguish the variations from one another. Common attributes include size, color, storage capacity, or material.
- Variation Attribute Set: A logical grouping of individual attributes (up to 5) that you apply to a variation parent. Rather than assigning individual attributes one by one, bundling them into a set ensures efficiency and structural consistency across your catalog.
- Variation Product: The actual, purchasable record. It’s a child of the variation parent and represents one specific, unique combination of attribute values. Every variation product requires its own distinct SKU.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example : Selling a phone.

To understand how these constituents work together, consider a catalog offering a new smartphone.

- Variation Parent: Phone (non-purchasable umbrella record)
- Attributes: Individual traits such as memory (128 GB, 256 GB) and color (red, green)
- Variation Attribute Set: Phone specifications (a grouping that contains the memory and color attributes, applied directly to the phone variation parent)
- Variation Products: Based on the parent and the applied attribute set, the system houses the specific, purchasable child records. Each has its own SKU.
    
    - Phone - Red - 128 GB
    - Phone - Red - 256 GB
    - Phone - Green - 128 GB
    - Phone - Green - 256 GB

- **[Turn On Product Variants](https://help.salesforce.com/s/articleView?id=ind.product_catalog_turn_on_product_variants.htm&release=264.0.0&type=5)**  
    Enable product variation to create and manage variant products in Product Catalog Management and make them available for product discovery.
- **[Create a Variation Attribute Set in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_attribute_set_in_product_catalog_management.htm&release=264.0.0&type=5)**  
    Group product attributes, such as size or color, into an attribute set to apply them to products efficiently. Because a product can have multiple attributes, applying a set to one or more products rather than assigning individual attributes provides consistency across products.
- **[Create a Variation Parent](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_parent.htm&release=264.0.0&type=5)**  
    Group related product variants and simplify your catalog management. The parent variant stores shared attributes across a product’s different variants to eliminate redundant data entry for admins. Sales reps go to this parent variant in product discovery before selecting the exact specifications a customer needs.
- **[Create a Variation Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_variation_product.htm&release=264.0.0&type=5)**  
    Define specific, sellable configurations of a parent product. Each variation product represents a unique set of attribute values and has its own product code.