---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d5f22c4f2fbb83be3dc76a6e981787dd099225f05682819d9ada639197668e
title: Insurance CML Model Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-cml-model-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-cml-model-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 812be7d911172dbccd614703dce5ab4fd176a350de51c1cc4fd15e9078f69c8d
products:
  - Insurance
---

# Insurance CML Model Validation Input

Input representation of the insurance products and related records to validate against the active CML model.

## JSON Example


```nolang
{
  "productIds": ["01txx0000006iPnAAI"],
  "productSurchargeIds": ["0nSxx0000001DDDAAI"],
  "productClauseIds": ["0nPxx0000001EEEAAI"],
  "underwritingRuleIds": ["0nUxx0000001FFFAAI"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productClauseIds`|String[]|List of insurance product clause IDs to validate against the active CML model identified by `productIds`.|Optional|68.0|
|`productIds`|String[]|List of root product IDs to be validated. For each ID, the API verifies that the product has an active CML model associated with it.|Required|68.0|
|`productSurchargeIds`|String[]|List of product surcharge IDs to validate against the active CML model that’s identified by `productIds`. For each surcharge, the API checks whether the record exists, and whether every segment of its `ProductPath` is referenced by the active CML association. Don’t specify this property if you don’t want to validate surcharges for the products.|Optional|68.0|
|`underwritingRuleIds`|String[]|List of underwriting rule IDs to validate against the active CML model identified by `productIds`.|Optional|68.0|

