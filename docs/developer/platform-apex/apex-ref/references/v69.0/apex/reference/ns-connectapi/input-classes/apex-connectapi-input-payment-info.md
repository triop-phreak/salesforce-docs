---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d6b8a20d6a1ad71cbcc431f89d35023d2353ae557316747d5566a0488d1e371
title: ConnectApi.PaymentInfoInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b796ca181fd2e72095f0aa8c2e310052f9c4b7ae606fe777db7d64bbb2bd0f8d
products:
  - Salesforce Platform
---

# ConnectApi.PaymentInfoInputRepresentation

Payment information about additional funds required for an order.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`lastPaymentGatewayLogId`|String|Last payment gateway log ID for the new order payment summary.|Optional|60.0|
|`name`|String|Overrides the default name of the order payment summary created.|Optional|60.0|
|`paymentAuthorizationId`|String|Payment authorization ID to be used if needed to fund the exchange order.|Optional|60.0|
|`paymentIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<`String`>|Payment IDs for the new order payment summary.|Optional|60.0|
|`paymentMethodId`|String|Payment method ID for the new order payment summary.|Optional|60.0|

