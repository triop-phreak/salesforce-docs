---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6c482ae10f78ba558d3a50d225d22d285b0077c7286e48a5d452b6f686c950c
title: Usage Activation Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-activation-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-activation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f3b144e54e38a8bc4cf695b5a877aee07acb531878786d39c7137cb83f9a0e6
products:
  - Revenue Cloud
---

# Usage Activation Error

Output representation of a single error encountered while activating a usage product or one of its related records.

## JSON Example


```nolang
{
  "productUsageResourceId": "0iUxx0000000678",
  "usageResourceId": "0hUxx000000004",
  "message": "Related Unit of measure records is inactive, activate it first.",
  "objectApiName": "ProductUsageGrant",
  "fieldName": "DefaultUnitofMeasure",
  "recordId": "1BXSM000000404f4AA",
  "recordName": "PUG-000000001"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldName`|String|API name of the field that caused the error.|Big, 67.0|67.0|
|`message`|String|Human-readable description of the error.|Big, 67.0|67.0|
|`object​ApiName`|String|API name of the object on which the error occurred.|Big, 67.0|67.0|
|`productUsage​ResourceId`|String|ID of the ProductUsageResource record that links the product and the usage resource for which the error occurred.|Big, 67.0|67.0|
|`recordId`|String|ID of the record that failed activation.|Big, 67.0|67.0|
|`recordName`|String|Name of the record that failed activation.|Big, 67.0|67.0|
|`usage​ResourceId`|String|ID of the usage resource record from the input request for which the error occurred.|Big, 67.0|67.0|

