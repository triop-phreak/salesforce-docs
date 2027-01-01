---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8daccd08d34ba2d315895f9e9f3e6bb2a30a0d4351fb17659de201be7f782eb3
title: ccdl_sales_order_product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_sales_order_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_sales_order_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad69a93ee9a6bf45f20bd2149480b8d2c0361ffb0782da90f07ebee21e4419da
description: Order line-item table for placed B2C Commerce orders, keyed by documentNo, position, and siteId. Each row is one product line with its SKU, quantity, base and discounted pricing, and tax.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_sales\_order\_product

Order line-item table for placed B2C Commerce orders, keyed by documentNo, position, and siteId. Each row is one product line with its SKU, quantity, base and discounted pricing, and tax.

Default refresh frequency: **Hourly**.

Primary Key: (documentNo, position, siteId).

This table contains order line items of placed orders. This table excludes all orders where visitor consent hasn't been given to track activities. All monetary values are represented in the currency defined by the currencyCodeAlpha3 column, which represents the tendered currency for the sales order product.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| adjustedPriceAfterOrderDiscount | Double | Adjusted price after order-level discounts |
| basePrice | Double | Base price before adjustments |
| categoryId | String | Category identifier for the product |
| currencyCodeAlpha3 | String | ISO 4217 alpha-3 currency code |
| documentNo | String | Unique identifier for an order, scoped to site |
| grossPrice | Double | Gross price (including tax) |
| grossPriceAfterDiscounts | Double | Gross price after all discounts |
| isBonusProduct | Boolean | Whether this is a bonus/promotional product |
| isGift | Boolean | Whether this item is marked as a gift |
| netPrice | Double | Net price (excluding tax) |
| netPriceAfterDiscounts | Double | Net price after all discounts |
| orderPlacedTimestamp | Date | Timestamp when the customer placed the order |
| position | Integer | Position of line item within the order |
| productId | String | Product identifier |
| quantityUnit | String | Unit of measure for quantity |
| quantityValue | Double | Quantity of SKU ordered |
| siteId | String | Site identifier |
| sku | String | Stock keeping unit identifier |
| tax | Double | Tax amount |
| taxAfterDiscounts | Double | Tax amount after all discounts |
| taxBasis | Double | Tax basis amount |
| taxRate | Double | Tax rate applied |
| tenantId | String | Tenant identifier |
| version | String | Version of data stream |