---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07e18c5e3b93baad5a523af38b3b755f58cc793030c18287471a4851238970d2
title: Product Clause Update Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-update-product-clause-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-update-product-clause-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ea7006dd5b96f8eeffffa743b1ea1c8491759fb7392de51eb518a171db474d8
products:
  - Insurance
---

# Product Clause Update Details

Output representation of the details for an updated product clause.

## JSON Example


```nolang
{
  "isSuccess": true,
  "productClauseId": "0j4xx0000000001AAA",
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Clause Error[]](connect-responses-insurance-product-clause-error.md)|List of errors that occurred during processing.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the update operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|
|`productClauseId`|String|ID of the product clause that's updated.|Big, 65.0|65.0|

