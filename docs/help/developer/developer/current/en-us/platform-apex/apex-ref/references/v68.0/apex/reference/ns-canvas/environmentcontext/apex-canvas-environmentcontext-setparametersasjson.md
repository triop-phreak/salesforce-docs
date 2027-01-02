---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 409c0b7a9c360be0773513bc00a99d919b7838ed780491ddebe6da5e1bd7298f
title: setParametersAsJSON(jsonString)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-setparametersasjson.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-setparametersasjson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ba15dea07fb13e66ab0f7469375ae4f7c9d421f819a8a0bf9baabbd9e52f22
products:
  - Salesforce Platform
---

# setParametersAsJSON(jsonString)

Sets the custom parameters for the canvas app.

## Signature

`public void setParametersAsJSON(String jsonString)`



## Parameters

-   **_jsonString_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    The custom parameters that you need to set, serialized into a JSON format string.


## Return Value

Type: Void

## Usage

Use this method to set the current custom parameters for the canvas app. The parameters must be provided in a JSON string. You can use the [System.JSON.`serialize(objectToSerialize)`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/json/apex-class-system-json.md#serializeobjecttoserialize) method to serialize a map into a JSON string.

Setting the custom parameters will overwrite the custom parameters that are set for the current request. If you need to modify the current custom parameters, first get the current set of custom parameters by using [`getParametersAsJSON()`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getparametersasjson.md), modify the retrieved parameter set as needed, and then use this modified set in your call to setParametersAsJSON().

If the provided JSON string exceeds 32KB, a System.CanvasException will be thrown.

## Example

This example gets the current custom parameters, adds a new `newCustomParam` parameter with a value of ‘TESTVALUE’, and sets the current custom parameters.


```apex
Canvas.EnvironmentContext env = renderContext.getEnvironmentContext();

// Get current custom params
Map<String, Object> previousParams = 
    (Map<String, Object>) JSON.deserializeUntyped(env.getParametersAsJSON());

// Add a new custom param
previousParams.put('newCustomParam','TESTVALUE');

// Now replace the parameters with the current parameters plus our new custom param
env.setParametersAsJSON(JSON.serialize(previousParams));

```

