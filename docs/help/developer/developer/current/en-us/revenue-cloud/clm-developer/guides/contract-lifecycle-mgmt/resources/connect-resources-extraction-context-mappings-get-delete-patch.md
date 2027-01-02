---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c4d5d4d94817628efc6ea738480d28ffd4f9621406487372b375fbe68d23821
title: Extraction Context Mappings (DELETE, GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/connect-resources-extraction-context-mappings-get-delete-patch.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-extraction-context-mappings-get-delete-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a32f8089dd8c47bceff1289ce37508ded6ff8499b11177140bf2854d07f181d3
products:
  - Salesforce Contracts
---

# Extraction Context Mappings (DELETE, GET, PATCH)

Delete extraction context mapping details based on the specified context use case mapping ID. Get extraction context mapping details based on the specified context use case mapping ID. Update extraction context mapping details based on the specified context use case mapping ID.

## Resource


```nolang
/connect/clm/extraction-context-mappings/${contextUseCaseMappingId}
```

## Available Version

61.0

## HTTP Methods

DELETE GET PATCH

## Example for DELETE


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/extraction-context-mappings/11jSB000002XTWjYAO
```

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/extraction-context-mappings/11jSB000002XTWjYAO
```

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/clm/extraction-context-mappings/11jSB000002XTWjYAO
```

## Response Body for GET

[Extraction Context Mapping](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-extraction-context-mapping-output.md)

## Request Body for PATCH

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

## Response Body for PATCH

[Extraction Context Mappings](https://developer.salesforce.com/docs/revenue/clm-developer/responses/connect-responses-extraction-context-mappings-output.md)

