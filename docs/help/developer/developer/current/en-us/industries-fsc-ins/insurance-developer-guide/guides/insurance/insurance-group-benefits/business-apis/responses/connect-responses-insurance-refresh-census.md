---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20dc96a8c683663715426d0e4f7c38dd8aa979ce5ebe38784ce3a7dbbd3a223d
title: Update Group Census Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-refresh-census.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-refresh-census.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aac550b418a0790599478f107d7cf9605cc38fcb779aab0e5fc69baac0955613
products:
  - Insurance
---

# Update Group Census Response

Output representation of the details that are returned when you update a group census from policy enrollments and endorsements on an existing group benefits contract.

## JSON Example


```nolang
{
  "isSuccess": true,
  "message": "Census refresh started successfully",
  "groupCensusId": "0rfxx0000004C92AAA",
  "requestId": "08Pxx0000000001EAA",
  "errors": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while refreshing the group census. Shows `null` when the request succeeds.|Small, 68.0|68.0|
|`groupCensusId`|String|ID of the group census record that's updated.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation started successfully (`true`) or not (`false`).|Small, 68.0|68.0|
|`message`|String|Message describing the result of the asynchronous census refresh process.|Small, 68.0|68.0|
|`requestId`|String|ID of the asynchronous request that updates the group census for the specified group benefits contract. Use this ID to track the job or to retry a failed run.|Small, 68.0|68.0|

