---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4fd41d1fbf95deb97332ec6936a7c9c9816455919c1983fdf1baf05b44ee403
title: Class Pipeline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.system.Pipeline.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Pipeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb9dff55eaddd07af479df52ef15461c82e36b0135860f50b994f1e19a79eca7
products:
  - B2C Commerce
---

# Class Pipeline

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.system.Pipeline](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Pipeline.md)

A helper for executing pipelines from JavaScript. The main purpose for this API is to invoke process pipelines from
JavaScript controllers, e.g. pipelines that return with an end node and that do not perform user interactions.
Pipelines that span across multiple requests (e.g. that contain Interaction-Continue-Nodes) are not supported and may
not work as expected. The pipeline will be executed within the current request and not by a remote call, so this API
works roughly like a Call node in a pipeline. The called pipeline will get its own local pipeline dictionary. The
dictionary can be populated with initial values from an argument object. Any results from the pipeline can be read
from the pipeline dictionary that is returned by the [execute(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Pipeline.md#executestring) methods.


If an exception occurs during the pipeline processing, the Error-branch of the pipeline will be called. If no error
handling exists for the pipeline, the exception will be propagated and can be handled by the script code.


If the pipeline finishes with an End node, the name of the end node can be obtained from the returned pipeline
dictionary under the key 'EndNodeName'.


Example:


```
let Pipeline = require('dw/system/Pipeline');
let pdict = Pipeline.execute('MyPipeline-Start', {
    MyArgString:     'someStringValue',
    MyArgNumber:     12345,
    MyArgBoolean:    true
});
let result = pdict.MyReturnValue;
```


This feature requires an API version &gt;=15.5.



## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                   | Description          |
| ------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| static [execute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Pipeline.md#executestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                      | Executes a pipeline. |
| static [execute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Pipeline.md#executestring-object)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Executes a pipeline. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Method Details

### execute(String)
- static execute(pipeline: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [PipelineDictionary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.PipelineDictionary.md)
  - : Executes a pipeline.

    **Parameters:**
    - pipeline - the pipeline identifier, must consist of the pipeline name and the start node name, like             'PipelineName-StartNodeName'

    **Returns:**
    - the pipeline dictionary with the pipeline results

    **API Version:**
**note:** Available from version 15.5.
New convenience method for easier migration of pipeline-based systems to JavaScript controllers.

---

### execute(String, Object)
- static execute(pipeline: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), args: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [PipelineDictionary](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.PipelineDictionary.md)
  - : Executes a pipeline. The pipeline dictionary will be initialized with the provided arguments.

    **Parameters:**
    - pipeline - the pipeline identifier, must consist of a pipeline name and a start node name, like             'PipelineName-StartNodeName'
    - args - an object whose properties represent the initial values of the pipeline dictionary

    **Returns:**
    - the pipeline dictionary with the pipeline results

    **API Version:**
**note:** Available from version 15.5.
New convenience method for easier migration of pipeline-based systems to JavaScript controllers.

---


