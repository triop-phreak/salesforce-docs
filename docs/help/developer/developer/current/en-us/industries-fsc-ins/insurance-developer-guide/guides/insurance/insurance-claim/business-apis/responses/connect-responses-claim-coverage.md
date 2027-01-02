---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869c5c7496ebb6ae35fcb2aef5d13f25c6ac6a9d6e35e90bedf78a9e76576657
title: Claim Coverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e8cd1d64578f4bb40c2feb4e0af78080db707e8ae5ddada00143b6a124f3213
products:
  - Insurance
---

# Claim Coverage

Output representation for a claim coverage.

## JSON Example


```nolang
{
  "isSuccess": true,
  "coverageId": "0kPxx000000002fEAA",
  "errors": [],
  "warnings": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`coverageId`|String|ID of the claim coverage record.|Big, 65.0|65.0|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|Details of the errors that are associated with the API request.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|
|`warnings`|String[]|Warning messages that are generated when a claim coverage reserve amount exceeds the reserve amount defined at the claim level. The API operation still completes successfully. The messages identify which reserve limits are exceeded and by how much.|Small, 68.0|68.0|

