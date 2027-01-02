---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d04bd64126a6789e715e99b569a02bbef7e7b56f902933c321ae5e69c157aef8
title: Product Requirement Specification Version Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-product-requirement-specification-version-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-version-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af97af51b0525301ee3959126ea3943c0496a2f7924836e36ae016b6f3ea64c1
products:
  - Manufacturing
---

# Product Requirement Specification Version Input

Input representation for a list of specification versions, including version data and associated items.

## JSON Example


```nolang
{
  "properties": {
    "properties": [
      {
        "field": "VersionNumber",
        "value": "3.5"
      },
      {
        "field": "VersionName",
        "value": "Q1 2025 Release"
      },
      {
        "field": "ApprovalStatus",
        "value": "Pending"
      },
      {
        "field": "ApprovedBy",
        "value": "John Doe"
      }
    ]
  },
  "productRequirementSpecificationItems": {
    "productRequirementSpecificationItems": [
      {
        "properties": {
          "properties": [
            {
              "field": "TestCriteria",
              "value": "ISO-9001 Compliance"
            }
          ]
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productRequirementSpecificationItems`|[Product Requirement Specification Item Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-item-input.md)|A list of items associated with this version.|Optional|66.0|
|`properties`|[PropertiesListWrapperInput](#propertieslistwrapperinput)|A list of key-value pairs for the version's fields.|Required|66.0|

## PropertiesListWrapperInput

A list of key-value pairs.

## JSON Example


```nolang
{
    "properties": [
      {
        "field": "VersionNumber",
        "value": "3.5"
      },
      {
        "field": "VersionName",
        "value": "Q1 2025 Release"
      },
      {
        "field": "ApprovalStatus",
        "value": "Pending"
      },
      {
        "field": "ApprovedBy",
        "value": "John Doe"
      }
    ]
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|field|String|The API name of the field.|Required|66.0|
|value|String|The value for the specified field.|Required|66.0|

