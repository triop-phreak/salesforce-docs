---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f39ae27d7937268bbf71a7a7f4cad1971227d59bfa9e136335283b2ba2cabb62
title: Extraction Context Use Case Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-extraction-context-use-case-mapping.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-use-case-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2165e0fa6e1c16c1ddaac7bd6d0eb700d56628a47b65bd48767b11efb444a90b
products:
  - Salesforce Contracts
---

# Extraction Context Use Case Mapping

Output representation of extraction context use case mapping.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​UseCase​Input`|String|Stores the additional input required to execute the selected use case. For example, this property can store the LLM model associated with a template for the Extract Contract Details use case, such as `{"ModelName":"OpenAI"}`.|Small, 67.0|67.0|
|`context​Definition`|[Extraction Context Definition](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-definition.md)|Details of the extraction context definition.|Small, 61.0|61.0|
|`context​Mapping`|[Extraction Context Mapping](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-extraction-context-mapping.md)|Details of the extraction context mapping.|Small, 61.0|61.0|
|`record​Type`|String|Name of the record type associated with the use case mapping.|Small, 61.0|61.0|
|`target​Object`|String|Name of the target object for the use case mapping.|Small, 61.0|61.0|
|`template​Name`|String|Name of the template associated with the use case mapping.|Small, 61.0|61.0|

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
  }
}
```

