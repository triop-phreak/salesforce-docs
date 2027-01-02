---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0531259583c691292cd8594d9dcbe334139176e98aad3bbddbb2a50d33f68e52
title: mockRenderContext(applicationContextTestValues, environmentContextTestValues)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/test/apex-canvas-test-mockrendercontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-mockrendercontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f74caec9f12b5801d09e3bd604e295fe48580b7526f0517a929b2aa93aa8700
products:
  - Salesforce Platform
---

# mockRenderContext(applicationContextTestValues, environmentContextTestValues)

Creates and returns a test Canvas.RenderContext based on the provided application and environment context parameters.

## Signature

`public static Canvas.RenderContext mockRenderContext(Map<String,String> applicationContextTestValues, Map<String,String> environmentContextTestValues)`



## Parameters

-   **_applicationContextTestValues_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md),String\>

    Specifies a map of key-value pairs that provide mock application context data. Use [constants](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-constants.md) that are provided by Canvas.Test as keys. If `null` is provided for this parameter, the canvas framework generates some default mock application context values.

-   **_environmentContextTestValues_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md),String\>

    Specifies a map of key-value pairs that provide mock environment context data. Use [constants](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-constants.md) provided by Canvas.Test as keys. If `null` is provided for this parameter, the canvas framework generates some default mock environment context values.


## Return Value

Type: [Canvas.RenderContext](https://developer.salesforce.com/docs/platform/apex-ref/references/rendercontext/apex-interface-canvas-rendercontext.md)

## Usage

Use this method to create a mock Canvas.RenderContext. Use the returned RenderContext in calls to [Canvas.Test.`testCanvasLifecycle(lifecycleHandler, mockRenderContext)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-testcanvaslifecycle.md) for testing Canvas.CanvasLifecycleHandler implementations.

## Example

The following example creates maps to represent mock application and environment context data and generates a test Canvas.RenderContext. This test RenderContext can be used in a call to [Canvas.Test.`testCanvasLifecycle(lifecycleHandler, mockRenderContext)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-testcanvaslifecycle.md).


```apex
Map<String,String> appValues = new Map<String,String>();
appValues.put(Canvas.Test.KEY_NAMESPACE,'alternateNamespace');
appValues.put(Canvas.Test.KEY_VERSION,'3.0');

Map<String,String> envValues = new Map<String,String>();
envValues.put(Canvas.Test.KEY_DISPLAY_LOCATION,'Chatter');
envValues.put(Canvas.Test.KEY_LOCATION_URL,'https://MyDomainName.my.salesforce.com/_ui/core/chatter/ui/ChatterPage');//MyDomainName is a placeholder value

Canvas.RenderContext mock = Canvas.Test.mockRenderContext(appValues,envValues);
```

**See Also**  


-   [*Canvas Developer Guide*: Testing Your CanvasLifecycleHandler Implementation](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_testing_your_canvaslifecyclehandler.htm)

