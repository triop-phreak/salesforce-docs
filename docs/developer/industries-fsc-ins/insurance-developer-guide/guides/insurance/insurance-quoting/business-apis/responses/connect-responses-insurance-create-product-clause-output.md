---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6d4b8a7cded38f44c362773811b2004ecbb92af777448edaeb1033c88ac991d
title: Product Clauses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-create-product-clause-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-create-product-clause-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddf0b09c36c440dcf4eee748ebafde9c4e34522f1e4eefa1638f7a08a343557a
products:
  - Insurance
---

# Product Clauses

Output representation for a successfully created product clause.

## JSON Example


```nolang
{
  "productClauseId": "0j4xx0000000001AAA",
  "apiName": "AutoGlassClause_2025"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|API name of the product clause that's created.|Big, 65.0|65.0|
|`productClauseId`|String|ID of the product clause that's created.|Big, 65.0|65.0|

