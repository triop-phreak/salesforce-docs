---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 860ba6e2acd12d89c73aeb3a61df59e1418fcb680f384c086b3c71419206f07a
title: Generate Policy Limits Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-create-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-create-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648342a6bf10bfbb310610b451bebe9c3d140f514ca4ca7d2b8a345497b08ae0
products:
  - Insurance
---

# Generate Policy Limits Response

Output representation for the created insurance policy limit records.

## JSON Example


```nolang
{
  "policyLimitIds": [
    "0lYx00000004CvQEAU",
    "0lYx00000004CvREAU"
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors that are encountered during the processing of the API request.|Small, 65.0|65.0|
|`policyLimitIds`|String[]|List of IDs for the insurance policy limit records that are created.|Big, 65.0|65.0|

