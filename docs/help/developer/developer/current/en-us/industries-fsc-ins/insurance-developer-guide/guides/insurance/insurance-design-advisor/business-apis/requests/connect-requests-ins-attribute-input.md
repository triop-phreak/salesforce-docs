---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e02ee2ee2837694971d130b6df57bd1b58a6ed1b046bf49eec34394e2dd58e3
title: Insurance Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8e046459f63df9105bcdf9370bd524f0ef9dcd0440f58fbe3a650c46058f587
products:
  - Insurance
---

# Insurance Attribute Input

Input representation of one attribute definition to validate. Specify at least one of attribute ID, attribute code, or developer name.

## JSON Example


```nolang
{
  "attributeId": "0QPxx0000004CAAQ",
  "attributeCode": "Make",
  "attributeName": "Vehicle_Model"
}
```

## Properties

The API resolves each lookup in this order: attribute ID, then attribute code, and then developer name. If none of these properties is set, the corresponding result is invalid and `instructions` includes error code `SF-INS-DSAV-00032`.

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeCode`|String|Code of the attribute definition, such as `Make` or `Deductible`. The API uses this value when `attributeId` doesn’t resolve to an `AttributeDefinition` record.|Required if `attributeId` and `attributeName` aren’t specified|68.0|
|`attributeId`|String|ID of the attribute definition record. This identifier takes precedence over `attributeCode` and `attributeName`.|Required if `attributeCode` and `attributeName` aren’t specified|68.0|
|`attributeName`|String|Developer name of the attribute definition. The API uses this value when neither `attributeId` nor `attributeCode` resolves to an `AttributeDefinition` record. Matching is case-insensitive. For a dynamic context attribute, when you also specify `contextDefinitionId`, send the attribute’s dictionary name as configured in Setup.|Required if `attributeId` and `attributeCode` aren’t specified|68.0|

