---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 625a85f3528fb1abebb4cee489dd0bb2efc0c1bee88ddd191d11a0f58efc507b
title: Extraction Context Use Case Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-extraction-context-use-case-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-extraction-context-use-case-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0982c2be4bce17b384dbb0626a25197e1807b6765e0047a3a223a4404d6a6e4b
products:
  - Salesforce Contracts
---

# Extraction Context Use Case Mapping Input

Input representation of the use case-mapping configuration in the extraction context.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​UseCase​Input`|String|Additional input required to execute the selected use case, specified as a JSON string. For example, this property can store the LLM model associated with a template for the Extract Contract Details use case, such as `{"ModelName":"OpenAI"}`.|Optional|67.0|
|`context​Definition​DeveloperName`|String|Developer name of the context definition.|Required|61.0|
|`mapping​Name`|String|Name of the mapping.|Required|61.0|
|`record​Type`|String|Type of the record involved in the mapping.|Required|61.0|
|`target​Object`|String|SObject that the data maps to.|Required|61.0|
|`template​Name`|String|Name of the template used for the mapping.|Required|61.0|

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
  }
}
```

