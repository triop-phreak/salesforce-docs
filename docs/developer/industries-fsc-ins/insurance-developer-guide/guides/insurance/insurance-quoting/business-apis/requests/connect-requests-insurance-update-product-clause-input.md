---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bd0ae963aa0078292f1e4185bbdcd415794fe2be8124f7c23cf09bbcf7c268b
title: Product Clause Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-update-product-clause-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-update-product-clause-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8c044656a8b13011d5014a8b9d8cae5411ed81ae7197b108457737ea08a3a24
products:
  - Insurance
---

# Product Clause Update Input

Input representation for updating a product clause.

## JSON Example


```nolang
{
  "effectiveDate": "2026-01-01",
  "expirationDate": "2026-12-31",
  "variableMappings": [
    {
      "id": "a1Bxx0000000001AAA",
      "variable": "LimitAmount",
      "attribute": "NewCoverageLimit"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date from which the product clause is valid.|Optional|65.0|
|`expirationDate`|String|Date from which the product clause is no longer valid.|Optional|65.0|
|`variable​Mappings`|[Product Clause Variable Mapping Input[]](connect-requests-insurance-product-clause-variable-mapping-input.md)|Variable mappings for the product clause that must be updated.|Optional|65.0|

