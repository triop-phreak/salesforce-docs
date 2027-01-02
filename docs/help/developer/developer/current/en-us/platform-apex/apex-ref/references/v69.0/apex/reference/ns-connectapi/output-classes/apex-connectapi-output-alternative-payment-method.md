---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83f302e94bee58e6cb02ea8971a911883fa6775c220ae667b69f9f02ceed9305
title: ConnectApi.AlternativePaymentMethodOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-alternative-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-alternative-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c09efcf01264da0ecad5d0ae1db813b9954cdddb785236aad0a3149a8507d075
products:
  - Salesforce Platform
---

# ConnectApi.AlternativePaymentMethodOutput

Alternative payment method details output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|Salesforce Payments account to which this payment method is linked.|56.0|
|`comments`|String|Details about a record added by a user. Maximum of 1,000 characters.|56.0|
|`email`|String|Email address of the card holder.|56.0|
|`gatewayToken`|String|A unique, alphanumeric ID, called a token, that a payment gateway generates when it first processes a payment. The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments.|56.0|
|`gatewayToken​Details`|String|Detailed information about the gateway token.|56.0|
|`name`|String|Name that you assign to the payment method object.|56.0|

