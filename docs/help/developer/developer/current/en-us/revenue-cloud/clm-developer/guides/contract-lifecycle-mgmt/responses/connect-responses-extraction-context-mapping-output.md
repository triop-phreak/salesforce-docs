---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6039efff601cd91de5c1846ea9a740c2c03f9acb33648556a2ceb6b5ed6423ef
title: Extraction Context Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-extraction-context-mapping-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-mapping-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65d7b4a530b5846afa177c87fbfbf359e9cb69c172e75d0c5c4285ca418a38f
products:
  - Salesforce Contracts
---

# Extraction Context Mapping

Output representation of extraction context mapping.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`context​Attribute​Mapping`|[Context Attribute Mapping[]](connect-responses-extraction-context-attribute-mapping.md)|List of extraction context attribute mappings..|Small, 61.0|61.0|
|`context​UseCase​Mapping`|[Extraction Context Use Case Mapping](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-use-case-mapping.md)|Details of extraction context use case mapping.|Small, 61.0|61.0|
|`context​UseCase​Mapping​Id`|String|Record ID of the context use case mapping.|Small, 61.0|61.0|
|`isSuccess`|Boolean|Indicates whether the retrieval of mapping was successful (`true`) or not `false`.|Small, 61.0|61.0|

## Sample Response


```nolang
{
  "contextUseCaseMapping": {
    "templateName": "ContractExtractionTemplate",
    "targetObject": "Contract",
    "recordType": "CLM",
    "contextDefinitionName": {
      "id": "11Oxx0000007MnhEAE",
      "developerName": "David Taylor",
      "name": "Dav"
    },
    "contextMapping": {
      "id": "11Oxx0000007MnhEAE",
      "name": "David Taylor"
    },
    "additionalUseCaseInput": "{\"ModelName\":\"OpenAI\"}"
  },
  "contextAttributeMapping": [
    {
      "attributeName": "ContractName",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": false
    },
    {
      "attributeName": "ContractCustomField",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": true
    },
    {
      "attributeName": "Description",
      "attributeId": "11nxx000001hOozAAE",
      "targetObjectField": "Contract",
      "description": "extract startDate from the document",
      "isCustom": false
    }
  ],
  "isSuccess": true,
  "contextUseCaseMappingId": "ContextUseCaseMappingId"
}
```

