---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a76a0d246b2c45c63c4af1e328e09797fa0c919868fb29f684037454d8d88aa
title: Basic Pricing in Consumer Goods Cloud (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_simple_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_simple_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d82cd5ae4f94634e58bdcc828f83ec56749ba465884b8c9bcdf13ce25786ee
description: Basic Pricing in the Consumer Goods Cloud is a simple mechanism used to calculate order values based on the quantity of products ordered and static product conditions.
products:
  - Consumer Goods
release: "264"
---
# Basic Pricing in Consumer Goods Cloud (Enhanced Model)

Basic Pricing in the Consumer Goods Cloud is a simple mechanism used to calculate order values based on the quantity of products ordered and static product conditions.

### Required Editions

When an order is being placed, the Basic Pricing feature fetches the base price of the product and multiplies it with the order quantity to derive the total price of the order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Configuration Requirements

To use Basic Pricing, the following configurations are required:

- Order Template: You must enable the **Use Built-In Pricing** field in the Order Template. If this field is set to **No**, the system does not compute order pricing. As a result, the order totals will either remain zero (for new orders) or stay unchanged (for existing orders).
- Product Conditions: Basic pricing relies on Product Conditions to specify product prices. You can specify multiple conditions for a product based on attributes such as:
    
    - Price Type (For example, Factory or Consumer)
    - Price List Type (For example, Wholesaler or Direct Customer)
- Customer Extension Mapping: For the system to calculate the correct basic price, the Price Type and Price List Type defined in the Product Conditions must map to the Customer Role Price Type and Customer Role Price List Type attributes configured in the Customer Extension (Customer Role).