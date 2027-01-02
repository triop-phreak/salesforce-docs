---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75f9adc7146197f5337bb5ba790c345bc69bfb8c20fce379c9f708d9481fe308
title: ConnectApi.SubmitCartToExchangeOrderInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-submit-cart-to-exchange-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-submit-cart-to-exchange-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e76734a590e8506cdcdc111bdf1026a80c22e6a3465ccf24b265aeeb19dce857
products:
  - Salesforce Platform
---

# ConnectApi.SubmitCartToExchangeOrderInputRepresentation

Information required for a submit cart to exchange order action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`exchangeCartId`|String|ID of the cart used for adding items to the exchange order.|Required|60.0|
|`orderNumber`|String|Order number.|Optional|60.0|
|`orderSummaryId`|String|Order summary ID.|Required|60.0|
|`paymentInfoList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PaymentInfoInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-info.md)>|List of payment information when additional funds are needed for the newly created exchange order.|Optional|60.0|
|`referenceId`|String|Return order ID.|Optional|60.0|
|`reservationType`|String|The reservation that's created by the submit API. The possible values are Full, which means there’s a reservation against the exchange cart, or None if there’s no reservation.|Optional|61.0|
|`sequences`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.sharedOrderPaymentSummarySequenceInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-shared-order-payment-summary-sequence.md)>|Ordered list of order payment summaries and reserved balance amounts to apply them to.|Optional|60.0|

