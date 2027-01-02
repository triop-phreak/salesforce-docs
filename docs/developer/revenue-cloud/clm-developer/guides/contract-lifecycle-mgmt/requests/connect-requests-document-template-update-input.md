---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 258486da8a8043c1838c9e016c82131e96303dc55996eb9e6e039835c352b58c
title: Document Template Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-document-template-update-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-document-template-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fb174cd6f97dd50167461ad91c10903c2c9d43bc63bb9727c102a1faa834f2b
products:
  - Salesforce Contracts
---

# Document Template Update Input

Input representation to update a document template.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`content​Document​Id`|String|ID of the document associated with a document template.|Optional|60.0|
|`contextDefinition​Name`|String|Name of the context definition that contains the mapping details used for extraction in the Context Service token mapping type.|Required if the `tokenMappingMethodType`property is set to `ContextService`.|64.0|
|`contextMapping​Name`|String|Name of the context mapping used for extraction in the Context Service token mapping type.|Required if the `tokenMappingMethodType`property is set to `ContextService`.|64.0|
|`contextFilter​Name`|String|Name of the context filter that’s used to filter, order, or limit the data extracted from the context service at run time. This property is available only when `tokenMappingMethodType` property value is `ContextService`.|Optional|66.0|
|`contextTransformation​Name`|String|Name of the context transformation that’s used to transform the data extracted from the context service at run time. This property is available only when `tokenMappingMethodType` property value is `ContextService`.|Optional|67.0|
|`customClass​Name`|String|Name of a custom Apex class that’s used to transform token data before document generation. This property is available only when `tokenMappingMethodType` property value is `ContextService`.|Optional|66.0|
|`document​Generation​Mechanism`|String|Specifies the method for generating the document. Possible values are `Client-side` or `Server-side`. The default value is `Client-side`.|Optional|60.0|
|`extract​OmniData​Transform​Name`|String|Name of the OmniDataTransform bundle of the extract type.|Optional|60.0|
|`isActive`|Boolean|Indicates whether the document template is set to active (`true`) or inactive (`false`).|Optional|60.0|
|`mapper​OmniData​Transform​Name`|String|Name of the OmniDataTransform bundle of the mapper type.|Optional|60.0|
|`should​Display​Unmapped​Token`|Boolean|Indicates whether the document template unmapped tokens be displayed (`true`) or not (`false`).|Optional|60.0|
|`status`|String|Status to be set for the document template.|Optional|60.0|
|`tokenList`|String|List of tokens present in the document template.|Optional|60.0|
|`token​Mapping​MethodType`|String|Processing method for data that can originate from the same source object. Possible values are `ContextService` or `OmniDataTransform`. The default value is `ContextService`.|Required|60.0|
|`usageType`|String|Usage type of the document template.|Optional|60.0|

## JSON Example


```nolang
{
  "isActive": "false",
  "status": "Draft",
  "documentGenerationMechanism": "ClientSide",
  "extractOmniDataTransformName": "Extractor",
  "mapperOmniDataTransformName": "Mapper",
  "shouldDisplayUnmappedToken": "false",
  "tokenList": "token1,token2,token3",
  "tokenMappingMethodType": "ContextService",
  "contextDefinitionName": "QuoteProposal",
  "contextMappingName": "QuoteToContextMapping",
  "customClassName": "QuoteBundleTransformer", 
  "contextFilterName": "QuoteWithLargeQtyLineItems",
  "contextTransformationName": "QuoteBundleTransformation",
  "usageType": "Contract_Lifecycle_Management",
  "contentDocumentId": "069xxxxxxxxxxxxxxx"
}
```

