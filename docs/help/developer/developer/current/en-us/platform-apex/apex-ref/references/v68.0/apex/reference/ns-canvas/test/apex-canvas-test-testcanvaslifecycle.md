---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60cf3ec927a09be411a90353932757a2fba58201d61c417f6cd1f06bc0615b64
title: testCanvasLifecycle(lifecycleHandler, mockRenderContext)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/test/apex-canvas-test-testcanvaslifecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-testcanvaslifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07234933563ad002d4a1e2d8142c68276e151f9955896b2826bf340f3cd09e30
products:
  - Salesforce Platform
---

# testCanvasLifecycle(lifecycleHandler, mockRenderContext)

Calls the Canvas test framework to invoke a CanvasLifecycleHandler with the provided RenderContext.

## Signature

`public static Void testCanvasLifecycle(Canvas.CanvasLifecycleHandler lifecycleHandler,Canvas.RenderContext mockRenderContext)`



## Parameters

-   **_lifecycleHandler_**:

    Type: [Canvas.CanvasLifecycleHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md)

    Specifies the CanvasLifecycleHandler implementation that you need to invoke.

-   **_mockRenderContext_**:

    Type: [Canvas.RenderContext](https://developer.salesforce.com/docs/platform/apex-ref/references/rendercontext/apex-interface-canvas-rendercontext.md)

    Specifies the RenderContext information that you need to provide to the invoked CanvasLifecycleHandler. If `null` is provided for this parameter, the canvas framework generates and uses a default mock RenderContext.


## Return Value

Type: Void

## Usage

Use this method to invoke an implementation of [Canvas.CanvasLifecycleHandler.`onRender(renderContext)`](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-canvas-canvaslifecyclehandler-onrender.md) with a mock [Canvas.RenderContext](https://developer.salesforce.com/docs/platform/apex-ref/references/rendercontext/apex-interface-canvas-rendercontext.md) that you provide.

## Example

The following example creates an Apex test class that uses maps to represent mock application and environment context data. The mock RenderContext object is then used to invoke a CanvasLifecycleHandler object. In this example, the CanvasLifecycleHandler is defined as MyCanvasListener, which is example implementation provided in [Canvas.RenderContext](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md).


```apex
@IsTest
public with sharing class CanvasRendercontextTest {
    @IsTest
    static void testRenderContext(){
        // Set some application context data in a Map
        Map<String,String> appValues = new Map<String,String>();
        appValues.put(Canvas.Test.KEY_NAMESPACE,'alternateNamespace');
        appValues.put(Canvas.Test.KEY_VERSION,'3.0');
        
        // Set some environment context data in a MAp
        Map<String,String> envValues = new Map<String,String>();
        envValues.put(Canvas.Test.KEY_DISPLAY_LOCATION,'Chatter');
        envValues.put(Canvas.Test.KEY_LOCATION_URL,'https://MyDomainName.my.salesforce.com/_ui/core/chatter/ui/ChatterPage');
        
        // Create a mock RenderContext using the test application and environment context data Maps
        Canvas.RenderContext mock = Canvas.Test.mockRenderContext(appValues,envValues);
        
        // Set some custom params on the mock RenderContext
        mock.getEnvironmentContext().setParametersAsJSON('{\"param1\":1,\"boolParam\":true,\"stringParam\":\"test string\"}');
        
        // Create a CanvasLifecycleHandler
        MyCanvasListener handler = new MyCanvasListener();
        
        // Use the mock RenderContext to invoke the CanvasLifecycleHandler
        Canvas.Test.testCanvasLifecycle(handler,mock);
	}
}
```

**See Also**  


-   [*Canvas Developer Guide*: Testing Your CanvasLifecycleHandler Implementation](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_testing_your_canvaslifecyclehandler.htm)

