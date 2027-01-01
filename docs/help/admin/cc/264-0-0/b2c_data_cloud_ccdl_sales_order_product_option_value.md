---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62402209f6c27b2e9e8cf1f9462530e21e1ca5f557bbad91c0c9cee74ac4c4d1
title: ccdl_sales_order_product_option_value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_sales_order_product_option_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_sales_order_product_option_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1340082da805d3359e19d9d3d25732ff5f77f8a696c58b9cd820f5b881b188be
description: Contains product option values for line items in B2C Commerce sales orders. Each record represents a selected option value for a product in an order.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_sales\_order\_product\_option\_value

Contains product option values for line items in B2C Commerce sales orders. Each record represents a selected option value for a product in an order.

Default refresh frequency: **Hourly**.

Primary Key: (documentNo, position, productOptionId).

This table represents a linkage between an order line item (a sold product) and an option applied to that product. For any product line item in an order for which there's an associated option selection, there's a corresponding entry in this table.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| documentNo | String | Unique identifier for an order, scoped to site |
| orderPlacedTimestamp | Date | Timestamp when the customer placed the order |
| position | Integer | Position of line item within the order |
| productId | String | Product identifier (null if shared) |
| productOptionId | String | Identifier for the product option |
| siteId | String | Site identifier |
| tenantId | String | Tenant identifier |
| valueId | String | Identifier for the selected option value |
| version | String | Version of data stream |