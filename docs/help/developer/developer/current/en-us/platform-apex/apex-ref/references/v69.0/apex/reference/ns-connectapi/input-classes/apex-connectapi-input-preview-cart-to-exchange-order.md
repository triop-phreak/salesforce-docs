---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa806351c8454756f4492916c11a441a7a149cf56de3baba4d166c887a53ee54
title: ConnectApi.PreviewCartToExchangeOrderInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-preview-cart-to-exchange-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-preview-cart-to-exchange-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8169c8b1efc9756620d837eddff55b85d9da71d4a95133d05063c8a03d302b0e
products:
  - Salesforce Platform
---

# ConnectApi.PreviewCartToExchangeOrderInputRepresentation

Information required to preview a cart to exchange order.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`exchangeCartId`|String|ID of the cart used for adding items to the exchange order.|Required|60.0|
|`orderSummaryId`|String|Order summary ID.|Required|60.0|
|`referenceId`|String|Return order ID.|Required|60.0|
|`reservationType`|String|The type of the reservation.|Optional|61.0|

