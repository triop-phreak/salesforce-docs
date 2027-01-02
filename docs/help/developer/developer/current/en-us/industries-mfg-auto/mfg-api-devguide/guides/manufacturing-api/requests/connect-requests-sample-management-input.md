---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c834c447a59e1da8e255ba8d77a84484739d53fd8c6b891ef2a283e9bde03e4
title: Sample Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-sample-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-sample-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb121a85f952c6256cf8e6342067c841f17a70e4fb9ddfac45e12092794c909
products:
  - Manufacturing
---

# Sample Management Input

Input for creating, updating, or versioning a Product Requirement Specification.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`operation`|String|The action to perform.|Required|66.0|
|`productRequirementSpecification`|[Product Requirement Specification Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-product-requirement-specification-input.md)[]|The Product Requirement Specification data to process.|Required|66.0|
|`requestUniqueId`|String|A unique ID for request tracing. This ID is returned in the response.|Optional|66.0|

