---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28937d05c3bffb04f8d7d03b38a350a3807429cf74b98cb2af355a5044131f87
title: Document Template Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-document-template-request.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-document-template-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 904feedc8919373ac5a6c26747a237906d7c30533159d8c23ff87a680ec81347
products:
  - Salesforce Contracts
---

# Document Template Request

Input representation of a document template resource.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`content​DocumentId`|String|ID of the Document associated with a document template.|Optional|60.0|
|`contextDefinition​Name`|String|Name of the context definition that contains the mapping details used for extraction in the Context Service token mapping type.|Required if the `tokenMappingMethodType`property is set to `ContextService`.|64.0|
|`contextMapping​Name`|String|Name of the context mapping used for extraction in the Context Service token mapping type.|Required if the `tokenMappingMethodType`property is set to `ContextService`.|64.0|
|`contextFilter​Name`|String|Name of the context filter that’s used to filter, order, or limit the data extracted from the context service at run time. This property is available only when the `tokenMappingMethodType` property value is `ContextService`.|Optional|66.0|
|`contextTransformation​Name`|String|Name of the context transformation that’s used to transform the data extracted from the context service at run time. This property is available only when the `tokenMappingMethodType` property value is `ContextService`.|Optional|67.0|
|`customClass​Name`|String|Name of a custom Apex class that’s used to transform token data before document generation. This property is available only when the `tokenMappingMethodType` property value is `ContextService`.|Optional|66.0|
|`document​Generation​Mechanism`|String|Specifies the method for generating the document. Possible values are `Client-side` or `Server-side`. The default value is `Client-side`.|Optional|60.0|
|`extractOmniDataTransformName`|String|Name of the OmniDataTransform bundle of the extract type.|Optional|60.0|
|`mapper​OmniData​Transform​Name`|String|Name of the OmniDataTransform bundle of the mapper type.|Optional|60.0|
|`name`|String|Name of the document template.|Required|60.0|
|`tokenList`|String|List of tokens present in the document template.|Optional|60.0|
|`token​Mapping​MethodType`|String|Processing method for the data that can originate from same source object. Possible values are `ContextService` or `OmniDataTransform`. The default value is `ContextService`.|Required|60.0|
|`token​Mapping​Type`|String|Mapping type for tokens of the document template.|Required|60.0|
|`type`|String|Type of document template.|Required|60.0|
|`usageType`|String|Usage type of the document template.|Optional|60.0|

## JSON Example


```nolang
{
  "name": "TemplateName",
  "type": "MicrosoftWord/MicrosoftPowerpoint/Microsoft365Word",
  "tokenMappingMethodType": "OmniDataTransform",
  "tokenMappingType": "JSON",
  "extractOmniDataTransformName": "ExtractName",
  "mapperOmniDataTransformName": "MapperName",
  "contentDocumentId": "069xx0000004CyeAAE",
  "documentGenerationMechanism": "ServerSide",
  "usageType": "Contract_Lifecycle_Management",
  "tokenList": "token1,token2,token3"
}
```

This example shows a sample request with `ContextService` as the value of the tokenMappingMethodType property.


```nolang
{
  "name": "TemplateName",
  "type": "MicrosoftWord/MicrosoftPowerpoint/Microsoft365Word",
  "tokenMappingMethodType": "ContextService",
  "contextDefinitionName": "QuoteProposal",
  "contextMappingName": "QuoteToContextMapping", 
  "customClassName": "QuoteBundleTransformer", 
  "contextFilterName": "QuoteWithLargeQtyLineItems",
  "contextTransformationName": "QuoteBundleTransformation",
  "tokenMappingType": "JSON",
  "extractOmniDataTransformName": "ExtractName",
  "mapperOmniDataTransformName": "MapperName",
  "contentDocumentId": "069xx0000004CyeAAE",
  "documentGenerationMechanism": "ClientSide",
  "usageType": "Contract_Lifecycle_Management",
  "tokenList": "token1,token2,token3"
}
```

