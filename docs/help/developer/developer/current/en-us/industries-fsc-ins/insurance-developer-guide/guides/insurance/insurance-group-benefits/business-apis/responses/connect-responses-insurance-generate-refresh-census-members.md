---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db5a3583b35663839c961178d402c7a6167c2e55e3d998a90c22f9e0a3af7be9
title: Insurance Generate Refresh Census Members Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-generate-refresh-census-members.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-generate-refresh-census-members.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fe12ffa3db873e50edca9f81b1c0ad90993f7cd8a75810907582fb6f3476195
products:
  - Insurance
---

# Insurance Generate Refresh Census Members Response

Output representation of the details when you generate or update group census members from policy information on an existing group benefits contract.

## JSON Example


```nolang
{
  "isSuccess": true,
  "groupCensusId": "0rfxx0000004C92AAA",
  "errors": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors encountered during the generate or update census members operation. Shows `null` when the request succeeds.|Small, 68.0|68.0|
|`groupCensusId`|String|ID of the group census whose member details are generated or updated.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Small, 68.0|68.0|

