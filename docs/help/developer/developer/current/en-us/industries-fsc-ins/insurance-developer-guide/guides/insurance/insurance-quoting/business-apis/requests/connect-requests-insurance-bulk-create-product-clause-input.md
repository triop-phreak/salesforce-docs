---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b032c6f031f057a33fa6b3a2502d67efb4ef13c20e6d0548cbc01b299d9d0ef
title: Bulk Product Clause Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-bulk-create-product-clause-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-bulk-create-product-clause-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d70a208215580ef59b9ddb9e8c2a6b74e2760b50623bd5411601267b34e3c727
products:
  - Insurance
---

# Bulk Product Clause Input

Input representation for creating one or a list of product clauses.

## JSON Example


```nolang
{
  "productClauses": [
    {
      "apiName": "AutoGlassClause_2025",
      "name": "Auto Glass Clause",
      "effectiveDate": "2025-01-01",
      "expirationDate": "2025-12-31",
      "insuranceClauseId": "0j1xx0000000001AAA",
      "rootProduct": "01t000000003CCC",
      "productPath": "01t000000003DDD",
      "variableMappings": [
        {
      "variable": "DeductibleAmount",
      "variableType": "Currency",
      "attribute": "WaiverAmount"
        }]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productClauses`|[Product Clause Input[]](connect-requests-insurance-create-product-clause-input.md)|Details to create product clauses.|Required|65.0|

