---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9bccf131384ee780da9adeb4fcd350d66313f405ee05c0c118d3e98a83c7828
title: Insurance Update Member Plans
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-update-member-plans-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-update-member-plans-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36ad6da67ef1f4aa828a2b8c79fa084af678690ba57f66ddb5f457bb8ee1fc98
products:
  - Insurance
---

# Insurance Update Member Plans

Output representation for the update member plans operation.

## JSON Example


```nolang
{
  "errors": [],
  "failedPlans": [],
  "isSuccess": true,
  "memberId": "0r6xx000000001aEAA",
  "updatedMemberPlans": [
    "0r8xx000000003jEAA"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|List of errors that occurred for the API request.|Small, 65.0|65.0|
|`failedPlans`|String[]|List of plan IDs that failed to be updated.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the overall operation is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`memberId`|String|ID of the group census member.|Small, 65.0|65.0|
|`updated​MemberPlans`|String[]|List of IDs for the member plan records that are successfully updated.|Small, 65.0|65.0|

