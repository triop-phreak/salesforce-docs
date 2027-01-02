---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f11898b81a1be02e683e3860c5a167856219cb3c2fb140efe6ef904dfa318ac3
title: getEnvironmentContext()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/rendercontext/apex-canvas-rendercontext-getenvironmentcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-rendercontext-getenvironmentcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 702c895219d01d1bd6c3eaf7540a83043a6769d429412f19fb7c23317f6c6127
products:
  - Salesforce Platform
---

# getEnvironmentContext()

Retrieves the environment context information.

## Signature

`public Canvas.EnvironmentContext getEnvironmentContext()`



## Return Value

Type: [Canvas.EnvironmentContext](https://developer.salesforce.com/docs/platform/apex-ref/references/environmentcontext/apex-interface-canvas-environmentcontext.md)

## Usage

Use this method to get the environment context information for your canvas app.

## Example

The following example implementation of the [CanvasLifecycleHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md) onRender() method uses the provided RenderContext to retrieve the environment context information and then modifies the custom parameters.


```apex
public void onRender(Canvas.RenderContext renderContext) {
   Canvas.EnvironmentContext env = 
        renderContext.getEnvironmentContext();
        
    // Retrieve the custom params
    Map<String, Object> previousParams = (Map<String, Object>)
          JSON.deserializeUntyped(env.getParametersAsJSON());

    previousParams.put('param1',1);
    previousParams.put('param2',3.14159);

    ...

    // Now, add in some opportunity record IDs
    Opportunity[] o = [SELECT Id, name FROM opportunity WITH USER_MODE];
    previousParams.put('opportunities',o);

    // Now, replace the parameters
    env.setParametersAsJSON(JSON.serialize(previousParams));
}
```

