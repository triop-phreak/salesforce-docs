---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d61b1989af881cb2f110483f5cfadb62ccce0c1358a357a9c6b2914ac0ea7e5
title: Product Clause Variable Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-product-clause-variable-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-product-clause-variable-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ad493dcf3a726f877c669d3f503d85132fa2a2567fd3e18c8dbd3bf4b2de5bf
products:
  - Insurance
---

# Product Clause Variable Mapping Input

Input representation for mapping an insurance clause variable to an insurance product variable.

## JSON Example


```nolang
{
  "id": "a1Bxx0000000001AAA",
  "variable": "LimitAmount",
  "variableType": "Currency",
  "attribute": "CoverageLimit"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attribute`|String|Attribute that's mapped to the variable of the Insurance Product Clause record.|Optional|65.0|
|`id`|String|ID of the Insurance Product Clause Variable Mapping record.|Optional|65.0|
|`variable`|String|Variable that's associated with the Insurance Product Clause record.|Required|65.0|
|`variableType`|String|Type of the variable that's associated with the attribute.|Optional|65.0|

