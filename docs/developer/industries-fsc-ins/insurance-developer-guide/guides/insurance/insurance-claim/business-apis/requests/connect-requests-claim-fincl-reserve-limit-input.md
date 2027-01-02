---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 851b6dccce761df9b18260395e5c2b3d12a979f598385fbb2689b499c9bb055e
title: Claim Financial Reserve Limit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-claim-fincl-reserve-limit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-fincl-reserve-limit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 323dcd62056b70e7971ca187a425b037a3bb7be2e578527f137de4db59d11bb9
products:
  - Insurance
---

# Claim Financial Reserve Limit Input

Input representation for creating a claim reserve limit.

## JSON Example


```nolang
{
  "description": "Reserve cap for auto product claims",
  "effectiveEndDate": "2026-12-31",
  "effectiveStartDate": "2026-01-01",
  "enforcementMode": "Block",
  "isActive": true,
  "name": "Auto Product Reserve Cap",
  "referenceRecordId": "01txx0000000001AAA",
  "reserveAmount": 100000.00,
  "reserveType": "Loss",
  "scopeType": "Product"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description of the claim reserve limit.|Optional|68.0|
|`effectiveEnd​Date`|String|Date when the claim reserve limit is no longer effective, in the ISO-8601 format (`yyyy-MM-dd`).|Optional|68.0|
|`effectiveStart​Date`|String|Date when the claim reserve limit is effective, in the ISO-8601 format (`yyyy-MM-dd`).|Optional|68.0|
|`enforcement​Mode`|String|Action to take when a claim payment exceeds the reserve limit. Valid values are `Warning` and `Block`.|Required|68.0|
|`isActive`|Boolean|Indicates whether the reserve configuration is active (`true`) or not (`false`).|Optional|68.0|
|`name`|String|Name of the claim reserve limit.|Required|68.0|
|`referenceRecord​Id`|String|ID of the insurance policy product that the reserve applies to.|Required when `scopeType` is `Product`|68.0|
|`reserveAmount`|Double|Maximum amount reserved for this scope and reserve type.|Optional|68.0|
|`reserveType`|String|Type of reserve that the claim reserve limit is for. Valid values are `Loss` and `Expense`.|Optional|68.0|
|`scopeType`|String|Hierarchical scope at which the claim reserve limit applies. Valid values are `Org` (org-wide) and `Product` (scoped to a specific product).|Optional|68.0|

