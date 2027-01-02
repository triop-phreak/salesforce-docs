---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56f57980e4630da3ca406ad8acb3b7f198d82a90d6fd53a75f138bc2e24a3984
title: ConnectApi.RefundResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-refund-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 511846a0f4368aaaa1a8dfe95d41ec8694f93a765299f2d79fc1e496910dbab3
products:
  - Salesforce Platform
---

# ConnectApi.RefundResponse

Refund output.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the account related to the refund record.|50.0|
|`amount`|Double|Total amount of the refund transaction performed in the payment request.|50.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment group record.|50.0|
|`effectiveDate`|Datetime|Date that the refund becomes effective.|50.0|
|`id`|String|ID of the refund record.|50.0|
|`refundNumber`|String|Number of the refund record that was created as a result of the request processing.|50.0|
|`requestDate`|Datetime|Date when the refund occurred.|50.0|
|`status`|String|Indicates the results of processing the refund transaction in the gateway. Can be DRAFT, PROCESSED or CANCELLED.|50.0|

