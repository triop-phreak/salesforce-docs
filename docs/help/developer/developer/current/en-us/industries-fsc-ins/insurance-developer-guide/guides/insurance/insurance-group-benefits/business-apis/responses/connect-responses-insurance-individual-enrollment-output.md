---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f50a8b5fb9e7dd66fb522e8650ec84200e43652685ed9769ff7796fcb209a844
title: Individual Enrollment Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-individual-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-individual-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8f41c5bc81dd24a6031726c421c439ea955fa6052ea59664e275c83ee4b60db
products:
  - Insurance
---

# Individual Enrollment Response

Output representation for the Individual Enrollment API.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "policies": [
    {
      "plan": "Gold Plan",
      "policy": "0YTp00000004C9wAAE"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that are encountered during the enrollment process.|Small, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the enrollment process is successful (`true`) or not (`false`).|Small, 65.0|65.0|
|`policies`|[Family Policy Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-family-policy-info-output.md)[]|List of policies that are created as part of the enrollment process.|Small, 65.0|65.0|

