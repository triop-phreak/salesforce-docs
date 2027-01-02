---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f0bff53e9d4f9ad5ebe916c7504646eb718121454b473ee47737df7ba7556d
title: DocumentGenerationProcess Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/apex/reference/ns-industries-docgen/documentgenerationprocess/apex-class-industries-docgen-documentgenerationprocess.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/apex-class-industries-docgen-documentgenerationprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e761340622ec8b9709ff4dc962c348b77c2c9d317a496dbee31ac19f0b5acea
products:
  - Salesforce Contracts
---

# DocumentGenerationProcess Class

The `DocumentGenerationProcess` class provides methods to manage document generation processes.

## Namespace

[industries_docgen](https://developer.salesforce.com/docs/revenue/clm-developer/apex-namespace-industries-docgen.md)

## Example


```apex
Map<String, Object> parameters = new Map<String, Object>();
parameters.put('requestText','{}');
parameters.put('type','GenerateAndConvert');
parameters.put('status','InProgress');
parameters.put('title','TestTitle');
//industries_docgen.DocumentGenerationProcess.createDocumentGenerationProcess(parameters);
Type type = Type.forName('industries_docgen.DocumentGenerationProcess');
System.Callable docgen = (System.Callable) type.newInstance();
docgen.Call('createDocumentGenerationProcess',parameters);
```

This Apex code creates a `DocumentGenerationProcess` record for server-side document generation. This code uses a Map as input that contains all the required fields to create an entry in the database.

-   **[DocumentGenerationProcess Methods](#documentgenerationprocess-methods)**  


## DocumentGenerationProcess Methods

The following are methods for `DocumentGenerationProcess`.

-   **[Call(methodName, inputMap)](#callmethodname-inputmap)**  


    Invokes a method with specified input parameters for the document generation process.


### `Call(methodName, inputMap)`

Invokes a method with specified input parameters for the document generation process.

#### Signature

`public Object Call(String methodName, Map<String,Object> inputMap)`



#### Parameters

-   **_methodName_**: Type: String Name of the method to be called.
-   **_inputMap_**: Type: `Map<String,Object>` Map that contains input parameters for the method that is called.

#### Return Value

Type: `Object`

