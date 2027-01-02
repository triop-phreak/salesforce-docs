---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e55b10c297f6b48ee4b443173009aea3e81e87ca6beb6424ed1992695b5e583
title: Insurance Get Eligible Product Clauses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-get-eligible-clauses-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-get-eligible-clauses-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08e1ab7144295fbe4ed07955aca32c8fb885dc618f499d6065870c824ef6cb84
products:
  - Insurance
---

# Insurance Get Eligible Product Clauses

Output representation for eligible clauses.

## JSON Example


```nolang
{
  "errors": [],
  "insuranceProductClauses": [
    {
      "category": "Manual",
      "clauseName": "Manual Clause 1",
      "description": "This is a manually added clause.",
      "effectiveDate": "2025-10-01T12:00:00.000Z",
      "expirationDate": "2026-10-01T12:00:00.000Z",
      "insuranceProductClauseId": "a4Lxx000000Cde1EAC",
      "type": "Clause"
    }
  ],
  "success": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Clause Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-product-clause-error.md)[]|List of errors that occurred during the API operation.|Big, 65.0|65.0|
|`insurance​Product​Clauses`|[Insurance Product Clause Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-product-clause.md)[]|List of insurance product clauses.|Big, 65.0|65.0|
|`success`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

