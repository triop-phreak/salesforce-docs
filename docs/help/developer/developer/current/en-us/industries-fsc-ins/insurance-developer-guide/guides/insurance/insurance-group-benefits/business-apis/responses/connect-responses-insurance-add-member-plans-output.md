---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 905453fe61debf32e07a96589056f76699b3f2c4b99c02f8ccd085a6f7c76758
title: Insurance Add Member Plans
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-add-member-plans-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-add-member-plans-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c3b184f11fab67a80a10d954c75b4e212e5a1060558c1c091ec1822a572652f
products:
  - Insurance
---

# Insurance Add Member Plans

Output representation for the add member plans operation.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "memberId": "0r6xx000000001aEAA",
  "memberPlans": [
    "0rjxx00000000fx",
    "0rjxx00000000fy",
    "0rjxx00000000fz"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|List of errors that occurred during the API operation.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API executed successfully (`true`) or not (`false`).|Small, 65.0|65.0|
|`memberId`|String|ID of the group census member.|Small, 65.0|65.0|
|`memberPlans`|String[]|List of IDs for the member plans that are successfully added.|Small, 65.0|65.0|

