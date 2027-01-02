---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d1da9e1c712a4cf7da14d4d714e1965c62d686f943cf2a36f73c562d459f5d6
title: ConnectApi.RefundLineApplyRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-refund-line-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-refund-line-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d54742d8eddb2c6465eceb8ebf799b46f82336d3544697a96d1f315c13f914c3
products:
  - Revenue Cloud
---

# ConnectApi.RefundLineApplyRequest

Input representation of the details of a transaction refund request. This representation outlines the properties of a refund, including the refund amount and ID of the payment or credit memo record that the refund is applied to.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount to refund.|Required|64.0|
|`appliedToId`|String|ID of a payment or credit memo record. The refund is applied to this object.|Required|64.0|
|`comments`|String|Additional details of the refund request.|Optional|64.0|
|`effectiveDate`|Datetime|Date from when the refund is in effect.|Optional|64.0|

