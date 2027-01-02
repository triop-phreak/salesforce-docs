---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aefd28fc5e6d204ec9670c7d993d74f53ca06d78d4beadfd4bd723185816e199
title: ConnectApi.PostAuthRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-post-auth.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-post-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d17bbfe56b4a4e597ae4191e7865a93c7e039cc62a61bf97cb20da338dd67ff1
products:
  - Salesforce Platform
---

# ConnectApi.PostAuthRequest

Payment post authorization input consumed by the payment post authorization service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-gateway-callable-base.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account of the customer for the authorized payment.|Required|54.0|
|`amount`|Double|Amount of the post authorization.|Required|54.0|
|`comments`|String|Comments for payment post authorization. Maximum of 1000 characters.|Optional|54.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|Optional|54.0|
|`effectiveDate`|Datetime|Date that the payment post authorization occurs.|Required|54.0|
|`paymentGatewayId`|String|Payment gateway that evaluates the post authorization.|Required|54.0|
|`paymentGroup`|[`ConnectApi.​PaymentGroup​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-group.md)|Payment group associated with or to be created for the request. Request must contain either a paymentGroupId or paymentGroup, but not both.|Optional|54.0|
|`paymentMethod`|[`ConnectApi.​PostAuthApi​PaymentMethod​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-post-auth-api-payment-method.md)|Payment method sent for the post authorization.|Required|54.0|

