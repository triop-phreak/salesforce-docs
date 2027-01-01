---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a442692ab4fca9e02113c0c73c24ae2d99bc4d0e85ad62ac73dc24b86a4175b
title: March 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_march_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_march_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0125ae479846baf77fb84ecf59e8db6305298c26f3ec889e23187da02e137f9b
description: SCAPI Features
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# March 2024

SCAPI Features

- With B2C Commerce 24.4:
    - Added the Shopper Custom Objects API for retrieving Custom Objects. For details, see [Shopper Custom Objects](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-custom-objects).
    - Added support for additional HTTP methods for Custom APIs. For details, see [Custom APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-apis.html).
- With B2C Commerce 24.3:
    - Updated the Orders API [updateOrderStatus endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/orders?meta=updateOrderStatus) to support a new update status `failed_with_reopen`.
    - Expanded the Shopper Search API [productSearch endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=productSearch) to include additional parameters: `productPromotions`, `imageGroups`, `priceRanges`, and `variants`. For details and best practices, refer to the [Shopper Search API documentation](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=Summary).
- Added the Customer API [searchCustomerGroup endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/customers?meta=searchCustomerGroup), which searches for customer groups for the siteId.
- Added response timeout handling for Sandbox instances. For more information see [Error Response Codes](https://developer.salesforce.com/docs/commerce/commerce-api/guide/error-response-codes.html#504-gateway-timeout).

For more detailed information, see[B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).