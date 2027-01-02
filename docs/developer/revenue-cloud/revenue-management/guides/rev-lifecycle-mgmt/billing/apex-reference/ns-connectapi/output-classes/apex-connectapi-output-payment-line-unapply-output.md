---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5f0fb564d30f49d4294f2c2d54831d00975c921114b9f03450d792432f13c2e
title: ConnectApi.PaymentLineUnapplyResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-payment-line-unapply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-payment-line-unapply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 737b1577bff37a8396c7d6335b657d4330bbeeffecebc1d2278360a18aefd2b6
products:
  - Revenue Cloud
---

# ConnectApi.PaymentLineUnapplyResponse

Output representation of the details of the reversed payment line application. The details include the ID of the payment line record and date when the payment line application was reversed.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`id`|String|ID of the payment line record.|64.0|
|`unapplied​Date`|Datetime|Date when the payment line application was reversed.|64.0|

