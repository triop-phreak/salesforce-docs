---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6c659e75d4fadddd08cf3c07f7f2914f89203b31da198143985c50b0ba0250d
title: Product Requirement Specification Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-product-requirement-specification-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2fd498646393f4d1ff824b4d03354039130ae9311c2911df37a26ba70535e57
products:
  - Manufacturing
---

# Product Requirement Specification Input

Input representation for the Product Requirement Specification data to process.

## JSON Example


```nolang
{
  "properties": {
    "properties": [
      {
        "field": "Name",
        "value": "Advanced Component Specification"
      },
      {
        "field": "Category",
        "value": "Electronics"
      },
      {
        "field": "Priority",
        "value": "High"
      }
    ]
  },
  "productRequirementSpecificationVersions": {
    "productRequirementSpecificationVersions": [
      {
        "properties": {
          "properties": [
            {
              "field": "VersionNumber",
              "value": "2.0"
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
|`productRequirementSpecificationVersions`|[Product Requirement Specification Version Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-version-input.md)|A list of specification versions, including version data and associated items.|Optional|66.0|
|`properties`|Property[[PropertiesListWrapperInput](#propertieslistwrapperinput)]|A list of key-value pairs for the specification's fields.|Required|66.0|

## PropertiesListWrapperInput

A list of key-value pairs.

## JSON Example


```nolang
{
  "properties": [
      {
        "field": "Name",
        "value": "Advanced Component Specification"
      },
      {
        "field": "Category",
        "value": "Electronics"
      },
      {
        "field": "Priority",
        "value": "High"
      }
    ]
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|field|String|The API name of the field.|Required|66.0|
|value|String|The value for the specified field.|Required|66.0|

