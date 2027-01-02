---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbf45832f8b8f73de5285d7fae35735ee704c458736ef07ff8a0f6a707cfc5e2
title: DocumentTemplate Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-industries-docgen/documenttemplate/apex-class-industries-docgen-documenttemplate.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-class-industries-docgen-documenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b81305220cf0d5d3a7fc07964b3e8ce242131f0db5b65ebdd035b7f9b2b5372
products:
  - Salesforce Contracts
---

# DocumentTemplate Class

The `DocumentTemplate` class provides methods to manage document generation templates.

## Namespace

[industries_docgen](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-industries-docgen.md)

## Example


```apex
System.Callable connect = (System.Callable) type.newInstance();
Map<String, Object> inputMap = new Map<String, Object>();
inputMap.put('documentTemplateId', templateId);
docTemplate = SObjectProxy.of(DocGenObjectMappings.getSObjectType(DocGenObjectMappings.DOCUMENT_TEMPLATE_STR).newSObject());
Map<String, Object> mapData = (Map<String, Object>)connect.Call('getNamespaceByDocumentTemplateId', inputMap);
```

This GET request retrieves the Namespace field from the DocumentTemplate entity, using the documentTemplate ID as input.

-   **[DocumentTemplate Methods](#documenttemplate-methods)**  


## DocumentTemplate Methods

The following are methods for `DocumentTemplate`.

-   **[Call(methodName, inputMap)](#callmethodname-inputmap)**  


    Invokes a method with input parameters to manage document templates.


### `Call(methodName, inputMap)`

Invokes a method with input parameters to manage document templates.

#### Signature

`public Object Call(String methodName, Map<String,ANY> inputMap)`



#### Parameters

-   **_methodName_**: Type: String Name of the method to be called.
-   **_inputMap_**: Type: `Map<String,ANY>` Map that contains input parameters for the method that is called.

#### Return Value

Type: `Object`

