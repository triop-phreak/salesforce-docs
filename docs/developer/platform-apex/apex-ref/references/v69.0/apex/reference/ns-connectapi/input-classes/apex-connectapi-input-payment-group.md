---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50fdd96f5c1426421fe05138f0de2c4d7be53f4027b5430b2e7d3e878179ae03
title: ConnectApi.PaymentGroupRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 149f78fc21ab0d108ac3553b370497a6653ffb4f35462c13fbca992c8834167d
products:
  - Salesforce Platform
---

# ConnectApi.PaymentGroupRequest

Payment group input consumed by a payment group service.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`createPaymentGroup`|Boolean|Specifies whether Salesforce needs to create a payment group (`true`) or not (`false`).|Optional|50.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|Optional|50.0|
|`id`|String|ID of the payment group record.|Optional|50.0|
|`sourceObjectId`|String|Source object ID of the payment group record. Supports only OrderId.|Optional|50.0|

