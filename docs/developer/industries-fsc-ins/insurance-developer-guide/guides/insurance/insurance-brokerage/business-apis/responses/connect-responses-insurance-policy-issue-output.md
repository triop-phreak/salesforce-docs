---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ba1647449a7e8d2ff57f56fa8c178505676c51112defe87a4d7ee0132baba39
title: Insurance Policy Issue Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-issue-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-issue-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43262a367d1e4ecc34489a6a5e27dc34d651f78bf9beef69e31503adb53affcb
products:
  - Insurance
---

# Insurance Policy Issue Details

Output representation details of the issue policy and issue endorse policy requests.

## JSON Example

This example shows a sample success response.


```nolang
{
    "errors": [],
    "transactionId": "0k9xx00000000CvAAI"
}
```

This example shows a sample error response.


```nolang
{
    "errors": [{ "code": "SF-INS-COM-00013", "message": "Something went wrong and we couldn’t issue the policy. Try again or ask your Salesforce admin for help." }],
    "transactionId": ""
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`transactionId`|String|Unique identifier of the transaction that's created for the policy issuance or endorsement process.|Small, 67.0|67.0|

