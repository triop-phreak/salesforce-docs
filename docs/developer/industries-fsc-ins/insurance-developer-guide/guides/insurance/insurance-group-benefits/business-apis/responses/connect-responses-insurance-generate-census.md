---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87f1801dba45d552d84977460758c7190d9d1ca22ab3303344e290b0191ec997
title: Insurance Generate Census Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-generate-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-generate-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19b3b4870079ac15ace038dce34ead61d277dfffa8fb68d77a4d9ad1d1a0086
products:
  - Insurance
---

# Insurance Generate Census Response

Output representation of the details when you generate a group census from the policies on an existing group benefits contract.

## JSON Example


```nolang
{
  "isSuccess": true,
  "message": "Census generation started successfully",
  "groupCensusId": "0rfxx0000004C92AAA",
  "requestId": "08Pxx0000000001EAA",
  "errors": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while generating the group census. Shows `null` when the request succeeds.|Small, 68.0|68.0|
|`groupCensusId`|String|ID of the group census record that's created from the contract policies.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the group census is created successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`message`|String|Message describing the result of the asynchronous census generation process.|Small, 68.0|68.0|
|`requestId`|String|ID of the asynchronous request that generates the group census for the specified group benefits contract. Use this ID to track the job or to retry a failed run.|Small, 68.0|68.0|

