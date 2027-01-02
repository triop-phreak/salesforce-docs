---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad298549ffcd7665f647b21719a2dea44e2f7c14e738b36b47ec49d1238c4e11
title: Delete Member Plans
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-delete-member-plans-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-delete-member-plans-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a29ceeaa81325dd34bba32b17060c94f969648cb113fbbca3ea9c2e149bc97e
products:
  - Insurance
---

# Delete Member Plans

Output representation for the member plan deletion process.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "memberId": "0r6p00000004C9wAAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors occurred during the API operation.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API executed successfully (`true`) or not (`false`).|Small, 65.0|65.0|
|`memberId`|String|ID of the group census member.|Small, 65.0|65.0|

