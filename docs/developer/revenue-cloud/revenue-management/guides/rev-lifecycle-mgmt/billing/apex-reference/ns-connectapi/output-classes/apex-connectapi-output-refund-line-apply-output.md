---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbf0849dd09c94184b5c207b7b90a44ee9eca4ae4d9d83210af545c62bb0c242
title: ConnectApi.RefundLineApplyResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-refund-line-apply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-refund-line-apply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8bfb4f2383a952626dd667282dc4618bf56ab5347f9bab1bac72ae7265b79ee
products:
  - Revenue Cloud
---

# ConnectApi.RefundLineApplyResponse

Output representation of the details of an applied refund. This representation includes the properties of a refund line, such as the date when the refund is applied against a payment and ID of the refund line record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`appliedDate`|Datetime|Date when the refund is applied against a payment.|64.0|
|`id`|String|ID of the refund line record.|64.0|

