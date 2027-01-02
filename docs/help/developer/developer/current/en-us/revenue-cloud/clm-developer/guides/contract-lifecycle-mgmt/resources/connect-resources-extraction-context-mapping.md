---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da29293f0fb5484adf3c2f155f874ffc00d72f47cf7a2173ff5c5a83783fcafd
title: Extraction Context Mapping (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-extraction-context-mapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78fae4b225b2010123e6df15a7d5f0dd2b4161dd8eee634766365479123875b4
products:
  - Salesforce Contracts
---

# Extraction Context Mapping (POST)

Create extraction context-mapping details that show how extracted data is associated with Salesforce fields.

## Resource


```nolang
/connect/clm/extraction-context-mappings
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/extraction-context-mappings
```

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "ContextUsecaseMapping": {
    "templateName": "ContractExtractionTemplate",
    "contextDefinitionDeveloperName": "ContractExtractionContextDefinition",
    "mappingName": "ContractExtractionMappingName",
    "targetObject": "Contract",
    "recordType": "CLM",
    "additionalUseCaseInput": "{\"ModelName\":\"OpenAI\"}"
  },
  "contextAttributeMapping": [
    {
      "attributeId": "11nxx000001hOozAAE",
      "description": "extract startDate from the document"
    },
    {
      "attributeId": "11nxx000001hOozAAV",
      "description": "extract startDate from the document"
    },
    {
      "attributeId": "11nxx000001hOozAAR",
      "description": "extract startDate from the document"
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`context​AttributeMapping`|[Extraction Context Attribute Mapping Input[]](../requests/connect-requests-extraction-context-attribute-mapping-input.md)|List of attributes and their mappings.|Yes|61.0|
|`context​UseCase​Mapping`|[Extraction Context Use Case Mapping Input](https://developer.salesforce.com/docs/revenue/clm-developer/requests/connect-requests-extraction-context-use-case-mapping-input.md)|Details of the use case for which the mapping is defined.|Yes|61.0|

## Response Body for POST

[Extraction Context Mappings](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-extraction-context-mappings-output.md)

