---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14aeb906b7f0821b66c4abb390e741d2ad34534540cd8f315a5cc04efdcb67fe
title: ConnectApi.ClaimFinclReserveLimitInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec22fca1ea3181c355a716d58a135f5dfc68acfc75932fdf48719255eea679ed
products:
  - Insurance
---

# ConnectApi.ClaimFinclReserveLimitInputRepresentation

Input representation for creating a setup-time claim financial reserve limit for an org or a product, for Loss or Expense.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|Description of the claim reserve limit.|Optional|68.0|
|`effectiveEndDate`|String|Date when the claim reserve limit is no longer effective, in the ISO-8601 format (`yyyy-MM-dd`).|Optional|68.0|
|`effectiveStartDate`|String|Date when the claim reserve limit is effective, in the ISO-8601 format (`yyyy-MM-dd`).|Optional|68.0|
|`enforcementMode`|String|Action to take when a claim payment exceeds the reserve limit. Valid values are `Warning` and `Block`.|Required|68.0|
|`isActive`|Boolean|Indicates whether the reserve configuration is active (`true`) or not (`false`).|Optional|68.0|
|`name`|String|Name of the claim reserve limit.|Required|68.0|
|`referenceRecordId`|String|ID of the insurance policy product that the reserve applies to.|Required when `scopeType` is `Product`|68.0|
|`reserveAmount`|Double|Maximum amount reserved for this scope and reserve type.|Optional|68.0|
|`reserveType`|String|Type of reserve that the claim reserve limit is for. Valid values are `Loss` and `Expense`.|Optional|68.0|
|`scopeType`|String|Hierarchical scope at which the claim reserve limit applies. Valid values are `Org` (org-wide) and `Product` (scoped to a specific product).|Optional|68.0|

