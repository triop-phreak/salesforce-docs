---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f7d85d0a49cf4fd3a96da37821fd660fa3fa8ca1cd56ba5a695211910f47213
title: Rating Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-rating-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1aa3543a9d19f48c36b2ed093c37b091328833f109884ea07bf00b429225758
products:
  - Insurance
---

# Rating Result

Output representation for the details of the product rating pricing results.

## JSON Example


```nolang
{
  "ratingResult": {
    "childNodes": [
      {
        "childNodes": [
          {
            "childNodes": [],
            "details": {
              "NetUnitPrice": 590.4,
              "InstanceKey": "bipd1",
              "ProductCode": "bipd",
              "NetTotalPrice": 590.4,
              "ProratedQLITaxAmount": 0
            }
          }
        ],
        "details": {
          "NetUnitPrice": 1485.84,
          "InstanceKey": "AutoSilver",
          "ProductCode": "autoSilver",
          "NetTotalPrice": 1485.84,
          "ProratedQLITaxAmount": 0
        }
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childNodes`|[Rating Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-result-output.md)[]|List of child nodes for which the rating results are calculated.|Small, 66.0|66.0|
|`details`|Map\<String, Object>|Details of the rating result of the parent node.|Small, 66.0|66.0|

