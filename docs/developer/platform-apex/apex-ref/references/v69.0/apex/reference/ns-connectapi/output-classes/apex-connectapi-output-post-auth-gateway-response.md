---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a182170f30122ea479a950e6a3f32c97d85714a079f17406762fe3023d18bc3
title: ConnectApi.PostAuthGatewayResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-post-auth-gateway-response.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-post-auth-gateway-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a265137181cdff1776bcc5102505243273a019f1101a88b71a0d04c8f93f529
products:
  - Salesforce Platform
---

# ConnectApi.PostAuthGatewayResponse

Gateway response after confirmation that the merchant is ready to capture payment of an existing pre-authorized transaction.

Sublass of [ConnectApi.AbstractGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-gateway-txn-response.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`gateway​AuthorizationCode`|String|Code used to authorize the payment that the payment gateway is processing.|54.0|
|`paymentMethod​Details`|[ConnectApi.​PaymentMethod​Details](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-method-details.md)|Details about the payment method.|54.0|

