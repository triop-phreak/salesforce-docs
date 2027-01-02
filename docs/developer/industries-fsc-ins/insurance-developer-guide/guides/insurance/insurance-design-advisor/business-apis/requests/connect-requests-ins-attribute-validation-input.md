---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1b66df70d58a189b1a05881a22afac01331b653d4d59f9c7acc4d29bfd98e14
title: Insurance Attribute Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-attribute-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-attribute-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 684b9169ff01d7f3773cc6ad3cc8ab64dc4b63df80dd84502c2b77d2b673cf3e
products:
  - Insurance
---

# Insurance Attribute Validation Input

Input representation of the attribute definitions to validate. Each lookup identifies one attribute definition by ID, code, or developer name.

## JSON Example


```nolang
{
  "contextDefinitionId": "11Oxx0000004CXqEAM",
  "attributeLookups": [
    {
      "attributeId": "0QPxx0000004CAAQ"
    },
    {
      "attributeCode": "Make"
    },
    {
      "attributeName": "Vehicle_Model"
    },
    {
      "attributeCode": "SF-INS-DSAV-00032"
    },
    {}
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeLookups`|[Insurance Attribute Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-attribute-input.md)[]|Attribute definitions to validate. Each entry identifies one attribute definition by ID, code, or developer name. The API confirms that each definition exists in the org and is active. Results are returned in the same order as this list.|Required|68.0|
|`contextDefinitionId`|String|ID of the context definition. When you specify this ID, dynamic context attributes, such as attributes whose names start with `DYN__INS__`, are resolved against that context definition’s dynamic-attributes catalog before the API looks up `AttributeDefinition` records.|Optional|68.0|

