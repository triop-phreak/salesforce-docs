---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8af3247b190fcf89451a6108e250a9681acd50257961618d7bc4252bdc23a783
title: ConnectApi.PaymentInitiationSourceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-initiation-source.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-initiation-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae00c6bd9273973850496ab94d4aebb1e532ccc413695297fce6574134eb5f19
products:
  - Salesforce Platform
---

# ConnectApi.PaymentInitiationSourceInputRepresentation

Payment initiation source input representation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`application`|[`ConnectApi.​Application`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiapplication)|Application that initiated this payment, such as Revenue Lifecycle Management (RLM).|Optional|63.0|
|`channel`|String|Channel that submitted the payment.|Optional|63.0|
|`customFields`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map containing custom field names and their corresponding IDs.|Optional|63.0|
|`process`|String|Process or component of the application that submitted the payment, such as the Billing component of RLM.|Optional|63.0|
|`standard​References`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, String>|Map of standard reference fields and their corresponding IDs.|Optional|63.0|

