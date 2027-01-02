---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a181530db4c97e23a3af4b6e93f6419de0837792bdbfc88ad9df1fd284b0b86b
title: Sample Management (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-sample-management.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-sample-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ed25f245138fe45b255ef5a598aedd9298450d8bf05daf67c158cc475fbb96b
products:
  - Manufacturing
---

# Sample Management (POST)

Creates, updates, or versions Product Requirement Specification records.

## Resource


```nolang
/connect/manufacturing/sample-management/product-specifications
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v66.0/connect/manufacturing/sample-management/product-specifications
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "requestUniqueId": "insert_op_req_1",
  "operation": "Insert",
  "productRequirementSpecification": {
    "properties": [
      {
        "field": "Name",
        "value": "Project Everest Core Requirements"
      },
      {
        "field": "AccountId",
        "value": "001xx000003GaGxAAK"
      },
      {
        "field": "Status",
        "value": "Draft"
      },
      {
        "field": "Alias__c",
        "value": "Requirements1136"
      }
    ],
    "productRequirementSpecificationVersions": [
      {
        "properties": [
          {
            "field": "Name",
            "value": "Functional1136"
          },
          {
            "field": "Purpose",
            "value": "To define the minimum viable product (MVP) features for Project Everest."
          },
          {
            "field": "Version",
            "value": "2"
          },
          {
            "field": "Scope",
            "value": "To define the minimum viable product (MVP) features for Project Everest."
          }
        ],
        "productRequirementSpecificationItems": [
          {
            "properties": [
              {
                "field": "Name",
                "value": "Functional1136"
              },
              {
                "field": "Statement",
                "value": "The system shall display a real-time summary of key performance indicators (KPIs) on the main dashboard."
              },
              {
                "field": "AcceptanceCriteria",
                "value": "The system shall display a real-time summary of key performance indicators (KPIs) on the main dashboard."
              },
              {
                "field": "Category",
                "value": "Functional"
              }
            ]
          }
        ]
      }
    ]
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`operation`|String|The action to perform.|Required|66.0|
|`productRequirementSpecification`|[Product Requirement Specification Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/requests/connect-requests-product-requirement-specification-input.md)[]|The Product Requirement Specification data to process.|Required|66.0|
|`requestUniqueId`|String|A unique ID for request tracing. This ID is returned in the response.|Optional|66.0|

## Response Body for POST

[Sample Management Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-sample-management-output.md)

