---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23f118892ed0da15d48601ceffea09885c324099ba9a542508d3bbf01a6670e3
title: ConnectApi.AbstractGatewayCommonResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-gateway-response.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-gateway-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3171e705f05582713bc8f05ca47cc22f762f94a98eb9d4ed12e3dce89d88984f
products:
  - Salesforce Platform
---

# ConnectApi.AbstractGatewayCommonResponse

Payment gateway response fields commonly used in payment services.

This class is abstract.

Superclass of [ConnectApi.AbstractGatewayResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-gateway-txn-response.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`gatewayAvsCode`|String|Used to verify the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.|50.0|
|`gatewayDate`|Datetime|Date when the notification occurred. Some gateways don’t send this value.|50.0|
|`gatewayMessage`|String|Error messages that the gateway returned for the notification request. Maximum length of 255 characters.|50.0|
|`gatewayResultCode`|String|Gateway-specific result code. You can map the result code to a Salesforce-specific result code. Maximum length of 64 characters.|50.0|
|`gatewayResultCodeDescription`|String|A description of the gateway-specific result code that a payment gateway returned. Maximum length of 1,000 characters.|50.0|
|`salesforceResultCode`|String|The Salesforce result code for the gateway result code.|50.0|

