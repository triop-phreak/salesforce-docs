---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a4fca1c9b20aa552077eb51919290b288d72e9d6f21f28da54cffbeb0390e6
title: Unit Of Measure Inheritance and Rounding Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_unit_of_measure_inheritance_and_rounding_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_unit_of_measure_inheritance_and_rounding_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c52caacd85fbe9f6713c46c1ceb25ca7f77218f5133278411c1ed2786d98410c
description: During decomposition, the fulfillment order product inherits the unit of measure from the related technical product. During technical assetization, the fulfillment asset inherits the unit of measure from the corresponding fulfillment order line item.
products:
  - Revenue Cloud
release: "264"
---
# Unit Of Measure Inheritance and Rounding Values

During decomposition, the fulfillment order product inherits the unit of measure from the related technical product. During technical assetization, the fulfillment asset inherits the unit of measure from the corresponding fulfillment order line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Quantity values are rounded off in both fulfillment order line items and fulfillment assets, based on the Dynamic Revenue Orchestrator's (DRO) Unit Of Measure (UOM) scale and rounding rules. See [Decimal Quantity Support in Product Catalog Management](https://help.salesforce.com/s/articleView?language=en_US&id=ind.product_catalog_decimal_quantity_support_in_product_catalog_management.htm&type=5).

When multiple commercial products with different UOMs decompose into a single technical product that uses the Aggregate quantity calculation method, the system sums up the quantity values of the commercial products without converting them to the technical product's UOM. The summed quantity is then applied to the fulfillment order product.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

Make sure that you convert all quantities of each commercial product to match the corresponding technical product's UOM before you submit the order to DRO.