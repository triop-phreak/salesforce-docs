---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 934055653e235d87c201e88d2931d3542cc74202169d76e1ae68138b1d043c79
title: Extraction Context Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-extraction-context-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-extraction-context-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0d2afd93743eab8951c9e8b7d865bf79d71afa135ea9a5d7d184bc725bbc581
products:
  - Salesforce Contracts
---

# Extraction Context Mapping Input

Input representation of a extraction context mapping.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`context​AttributeMapping`|[Extraction Context Attribute Mapping Input[]](connect-requests-extraction-context-attribute-mapping-input.md)|List of attributes and their mappings.|Yes|61.0|
|`context​UseCase​Mapping`|[Extraction Context Use Case Mapping Input](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-extraction-context-use-case-mapping-input.md)|Details of the use case for which the mapping is defined.|Yes|61.0|

## JSON Example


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

