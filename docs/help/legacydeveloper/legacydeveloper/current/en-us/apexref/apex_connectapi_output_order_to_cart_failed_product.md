---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ccd064d3edf7f14d970d6408874e71613b834e28b0ce44cce8c7364747eedb3b
title: ConnectApi.OrderToCartFailedProduct
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_order_to_cart_failed_product.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_order_to_cart_failed_product.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c234d96b2f6474a57f1e176782162b545b35860de916f81dbe2e479077aacb3
description: Product that could not be added to the cart from an order, with error information.
---
# ConnectApi.OrderToCartFailedProduct

Product that could not be added to the cart from an order, with error information.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| errorCode | String | Error code. | 57.0 |
| errorMessage | String | Error message about the cause of the failure. | 57.0 |
| productId | String | ID of the product. | 57.0 |
| productName | String | Name of the product. | 57.0 |
| productSKU | String | SKU of the product. | 57.0 |