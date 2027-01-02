---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7b6541563f4f9af9f5aacc57b0ef0bc58eeda5deb523bf018c06122dff4eb4c
title: Product Requirement Specification Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-product-requirement-specification-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa12f40d59c0f8ccd8c1e8e3ce0228ff7c6963a7a72d8a803ee14ad12bc9b44
products:
  - Manufacturing
---

# Product Requirement Specification Item Input

Input representation of a list of items associated with this version.

## JSON Example


```nolang
  {
    "properties": {
      "properties": [
        {
          "field": "ItemType",
          "value": "Quality Check"
        },
        {
          "field": "TestMethod",
          "value": "Visual Inspection"
        },
        {
          "field": "AcceptanceCriteria",
          "value": "No visible defects"
        },
        {
          "field": "SamplingSize",
          "value": "100"
        }
      ]
    }
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`properties`|[Property](#propertieslistwrapperinput)[PropertiesListWrapperInput]|A list of key-value pairs for the specification's fields| |66.0|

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

