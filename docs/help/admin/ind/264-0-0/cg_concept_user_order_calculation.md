---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e6790430e866bdb79ca2eaeb39a3dcc3dfe34baea198c886d4a1216778f117e
title: Order Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_order_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_order_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f92faf143f7eba04986eeb0415f7ef60428fbbe92e56021c5fa4373eb4659603
description: Order calculation determines the pricing information of an order and calculates the order value.
products:
  - Consumer Goods
release: "264"
---
# Order Calculation

Order calculation determines the pricing information of an order and calculates the order value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in , <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Order calculation is based on:

- Simple: The system calculates the order based on a simple pricing mechanism that calculates values depending on the number of ordered products. For simple pricing, enable the Use Built-In Pricing field in an order template. For orders with order templates that have the Use Built-In Pricing set as No, computation of order pricing isn't done, and order totals are either set as zero (new orders) or remain the same for existing orders.
- Advanced Pricing: The system calculates the order value based on the defined conditions. See [Attribute Configuration from Order Template](https://help.salesforce.com/s/articleView?language=en_US&id=sf.cg_concept_admin_map_attributes.htm&type=5) for more information.

- **[Penny Perfect Pricing (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_advanced_pricing.htm&release=264.0.0&type=5)**  
    Penny perfect pricing calculates orders based on maintained conditions and provides accurately calculated documents, such as invoices or orders while on the field. Advanced pricing supports the various condition types and various search strategies or key types, making finding the relevant condition possible.

#### See Also

- [Penny Perfect Pricing (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_advanced_pricing.htm&release=264.0.0&type=5 "Penny perfect pricing calculates orders based on maintained conditions and provides accurately calculated documents, such as invoices or orders while on the field. Advanced pricing supports the various condition types and various search strategies or key types, making finding the relevant condition possible.")