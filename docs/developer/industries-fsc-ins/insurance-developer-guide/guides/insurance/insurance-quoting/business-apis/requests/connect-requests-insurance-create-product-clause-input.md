---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c48849332b64bd78778e833203f575762856162d30ee2ef8723956e69a10426
title: Product Clause Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-create-product-clause-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-create-product-clause-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ff4458babc57e58562390931359380aa291d504d81238a2ce4539f0308220bc
products:
  - Insurance
---

# Product Clause Input

Input representation for the details of a single product clause to be created.

## JSON Example


```nolang
{
  "apiName": "DeductibleWaiver_2025",
  "name": "Deductible Waiver Clause",
  "effectiveDate": "2025-01-01",
  "expirationDate": "2025-12-31",
  "insuranceClauseId": "0j1xx0000000004DDD",
  "rootProduct": "01t000000003CCC",
  "productPath": "01t000000003DDD",
  "variableMappings": [
    {
      "variable": "DeductibleAmount",
      "variableType": "Currency",
      "attribute": "WaiverAmount"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the product clause.|Required|65.0|
|`effectiveDate`|String|Date from which the clause is valid.|Required|65.0|
|`expirationDate`|String|Date from which the clause is no longer valid.|Required|65.0|
|`insurance​ClauseId`|String|Insurance clause component that's associated with the product clause.|Required|65.0|
|`name`|String|Name of the product clause.|Required|65.0|
|`productPath`|String|Product path of the product clause.|Required|65.0|
|`productRelated​ComponentId`|String|Product-related component that's associated with the product clause.|Optional|65.0|
|`rootProduct`|String|Root product of the product clause.|Required|65.0|
|`variable​Mappings`|[Product Clause Variable Mapping Input[]](connect-requests-insurance-product-clause-variable-mapping-input.md)|List of variable mappings for the product clause.|Optional|65.0|

