---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2db3520d2456d5f749e4b2af8b96bd34f19a92e0218d20273398c85982c3eba
title: Add Eligible Product Clauses Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-add-eligible-product-clauses-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-add-eligible-product-clauses-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a8445ab81c20749210a3ca6ad5587901fa89d742199b2d0df3f4ff619dbb865
products:
  - Insurance
---

# Add Eligible Product Clauses Details

Output representation for adding eligible product clauses.

## JSON Example


```nolang
{
  "success": true,
  "quoteLineItemInsProductClauseIds": [
    "a1Cxx0000000001AAA"
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Clause Error[]](connect-responses-insurance-product-clause-error.md)|List of errors that occurred during processing.|Big, 65.0|65.0|
|`quoteLineItem​InsProduct​ClauseIds`|String[]|List of unique IDs for all insurance product clauses that are created for the specified quote line item|Big, 65.0|65.0|
|`success`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

