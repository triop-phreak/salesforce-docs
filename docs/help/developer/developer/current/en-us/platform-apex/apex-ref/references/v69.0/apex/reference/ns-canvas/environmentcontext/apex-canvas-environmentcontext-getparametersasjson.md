---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e894aff276f774366f089b5eb5081d7f419b8e49daed3f7ad30e7a73bfcf47
title: getParametersAsJSON()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-getparametersasjson.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getparametersasjson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf53483b45b54fe2a317d3c37d75956e74d71e86445ef27801c492e3c942b4f6
products:
  - Salesforce Platform
---

# getParametersAsJSON()

Retrieves the current custom parameters for the canvas app. Parameters are returned as a JSON string.

## Signature

`public String getParametersAsJSON()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

## Usage

Use this method to get the current custom parameters for the canvas app. The parameters are returned in a JSON string that can be de-serialized by using the [System.JSON.`deserializeUntyped(jsonString)`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/json/apex-class-system-json.md#deserializeuntypedjsonstring) method.

Custom parameters can be modified by using the [Canvas.EnvironmentContext.`setParametersAsJSON(jsonString)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-setparametersasjson.md) string.

## Example

This example gets the current custom parameters, de-serializes them into a map, and prints the results to the debug log.


```apex
Canvas.EnvironmentContext env = renderContext.getEnvironmentContext();

// Get current custom params
Map<String, Object> currentParams = 
    (Map<String, Object>) JSON.deserializeUntyped(env.getParametersAsJSON());
System.debug('Environment Context custom paramters: ' + currentParams);
```

