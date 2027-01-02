---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0cee46ae3eee3a1c1b87fc368772e782a21c3fd0803e1fa42096537ac1d783
title: Insurance CML Model Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-cml-model-validation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-cml-model-validation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fadd17ca0f536dd33bb6e8549e9c37cdead4e2296fbe98382a5f93b49e3a79f
products:
  - Insurance
---

# Insurance CML Model Validation Result

Output representation of the validation result for a single record. When the record isn’t valid, the `instructions` paramter describes the failure and recommended correction.

## JSON Example


```nolang
{
  "recordId": "0nSxx0000001DDDAAI",
  "recordType": "ProductSurcharge",
  "productPath": "01txx0000006iPnAAI/01txx0000006iPnBBB",
  "isValid": false,
  "instructions": "One or more products in the product path aren't referenced by the active CML model. Update the product path or associate the products with the CML model."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`instructions`|String|Human-readable resolution guidance that describes the reason for a validation failure and how to resolve it. This property contains details when `isValid` is `false`. For valid results, this property is either omitted or contains informational context, such as when a BRE-based underwriting rule has no CML rule key.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether this record passed validation (`true`) or not (`false`). When `false`, see `instructions` for the failure reason and correction.|Big, 68.0|68.0|
|`productPath`|String|`ProductPath` field value from the validated record. This property is shown only when `recordType` is `ProductSurcharge` or `InsuranceProductClause`.|Big, 68.0|68.0|
|`recordId`|String|ID of the record that’s validated.|Big, 68.0|68.0|
|`recordType`|String|Type of record. Valid values are `Product`, `ProductSurcharge`, `InsuranceProductClause`, and `UnderwritingRule`.|Big, 68.0|68.0|

