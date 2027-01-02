---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4400a84e4fc00d5282d86cb773f615117c3c4c77ece2b93e878904945eab7b00
title: ConnectApi.ApplicationsRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-apply-application.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-apply-application.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6a364d12bba2f9860fb357c920e9337ce7209d4d573947b8210b93c8aa2d952
products:
  - Revenue Cloud
---

# ConnectApi.ApplicationsRequest

Connect API representation of an application item input request for credit memo apply api

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|Credit amount to be applied to the invoice.|Required|62.0|
|`appliedToId`|String|ID of the invoice record to apply the credit for.|Required|62.0|
|`description`|String|Explanation or reason for applying the credit memo.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo.|Optional|62.0|

