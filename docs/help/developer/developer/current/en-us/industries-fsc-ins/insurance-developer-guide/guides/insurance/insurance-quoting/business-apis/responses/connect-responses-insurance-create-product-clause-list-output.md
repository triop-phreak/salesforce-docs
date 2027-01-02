---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36b32d1c05c41ac8a537b5e3379f7120a2e7cebf36ea72b05c32e1f71d3c7e73
title: Product Clause Creation Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-create-product-clause-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-create-product-clause-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7af4112048c6bc2315e4b8c9092e4cc339b3f64b7aaa8fb349a002d53d7ecda6
products:
  - Insurance
---

# Product Clause Creation Details

Output representation for the bulk creation of product clauses.

## JSON Example


```nolang
{
  "isSuccess": true,
  "productClauses": [
    {
      "productClauseId": "0j4xx0000000001AAA",
      "apiName": "AutoGlassClause_2025"
    }
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Clause Error[]](connect-responses-insurance-product-clause-error.md)|List of errors that occurred during processing.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the bulk creation operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|
|`productClauses`|[Product Clauses []](connect-responses-insurance-create-product-clause-output.md)|List of product clauses that are successfully created.|Big, 65.0|65.0|

