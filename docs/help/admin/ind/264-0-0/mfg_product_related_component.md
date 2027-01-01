---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdc99c0e215d7f8315445350845209884933f2cc3ec492283e8675593a3458f4
title: Product Related Component for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_product_related_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_product_related_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da3375292b84edcdfb5b49e5267aa8cd43a3e51dd180a13e8a8c83e473766ac
description: Defines structured relationships between a finished product and its components, parts, spare parts, or service items.
products:
  - Manufacturing
release: "264"
---
# Product Related Component for Manufacturing Cloud

Defines structured relationships between a finished product and its components, parts, spare parts, or service items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Use Case

A manufacturer sells finished products that contain required and optional components. Product Related Component records model these relationships, quantities, scaling behavior, and sequence so teams and systems can navigate the product structure consistently.

**Impact:** Give teams and systems an accurate view of product structure, required parts, optional parts, and quantity behavior.

## Key Features

Product Related Component records let you model how a finished product is built:

- Product relationships: Link a finished product to its parts, components, spare parts, or service items — for example, a machine linked to its filters, belts, and replacement kits.
- Required and optional parts: Mark each component as required or optional, so teams and systems know which parts a product must ship with and which are add-ons.
- Quantity and scaling: Define how many of each component a product needs and how that quantity scales, so bundles stay accurate as configurations change.
- Sequence: Control the order components appear in the product structure for consistent, predictable navigation.

- **[Create Product Related Component Records](https://help.salesforce.com/s/articleView?id=ind.mfg_create_product_related_component_records.htm&release=264.0.0&type=5)**  
    Make sure that the parent and child products exist in the product catalog, the required Manufacturing Cloud features are enabled, and your team can access the Product and Product Related Component objects. Apply relationship roles and flags consistently to maintain data integrity.