---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5bfdbdc58ddc3b49e63f7c188baa3cd6cf7958437f067325fa7355f402f77a8
title: Individual Mid-Term Adjustment Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-individual-mta-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-individual-mta-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27174a7b9dc0a9976cffa9a6f7b40aa9896144c888544bd2b856d45605548e25
products:
  - Insurance
---

# Individual Mid-Term Adjustment Response

Output representation for the Individual Mid-Term Adjustment API.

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
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that are encountered during the mid-term adjustment.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the mid-term adjustment is successful (`true`) or not (`false`).|Small, 68.0|68.0|
|`policies`|[Family Policy Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-family-policy-info-output.md)[]|List of policies that are created or updated as part of the mid-term adjustment.|Small, 68.0|68.0|

