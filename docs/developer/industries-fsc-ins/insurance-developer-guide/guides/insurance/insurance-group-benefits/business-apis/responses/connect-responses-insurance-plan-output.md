---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6474976d87d1e6d00e6208fb98c7a228037138c0aa314a6b3cf6ab1807a3c8
title: Insurance Plan Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-plan-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-plan-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc4ce9d49b78c9c33c0e3098419198a67ad3371e461e7fcd1f8128f475138ae3
products:
  - Insurance
---

# Insurance Plan Details

Output representation for contract group plans.

## JSON Example


```nolang
{
  "attributes": [],
  "coverages": [],
  "isOptional": false,
  "isPrimarySubscribed": true,
  "isSubscribed": true,
  "planDescription": "Gold medical coverage",
  "planId": "0gpp00000004C9wAAE",
  "planName": "Gold Plan"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributes`|[Object Map](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-object-map-output.md)[]|Attributes for the plan.|Small, 65.0|65.0|
|`coverages`|[Insurance Plan Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-plan-output.md)[]|Coverages for the contract group plan.|Small, 65.0|65.0|
|`isOptional`|Boolean|Indicates if the plan is optional for the group census member (`true`) or not (`false`).|Small, 65.0|65.0|
|`isPrimary​Subscribed`|Boolean|Indicates if the primary group census member is subscribed to the plan (`true`) or not (`false`).|Small, 65.0|65.0|
|`isSubscribed`|Boolean|Indicates if the group census member is subscribed to the plan (`true`) or not (`false`).|Small, 65.0|65.0|
|`planDescription`|String|Description of the contract group plan.|Small, 65.0|65.0|
|`planId`|String|ID of the contract group plan.|Small, 65.0|65.0|
|`planName`|String|Name of the contract group plan.|Small, 65.0|65.0|

