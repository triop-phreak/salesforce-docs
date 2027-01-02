---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da1e24db64a88fb9cf855ecd22e6a5f29998d358dacaf20cf5bf0d27e76aa52b
title: CanvasLifecycleHandler Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-canvas-canvaslifecyclehandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fb88f9b52beabc2630691bf9bd253074968a242822eb41a54e1b44ecbd0fc5f
products:
  - Salesforce Platform
---

# CanvasLifecycleHandler Interface

Implement this interface to control context information and add custom behavior during the application render phase.

## Namespace

[Canvas](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-canvas.md)

## Usage

Use this interface to specify what canvas context information is provided to your app by implementing the `excludeContextTypes()` method. Use this interface to call custom code when the app is rendered by implementing the `onRender()` method.

If you provide an implementation of this interface, you must implement `excludeContextTypes()` and `onRender()`.

## Example Implementation

The following example shows a simple implementation of CanvasLifecycleHandler that specifies that organization context information will be excluded and prints a debug message when the app is rendered.


```apex
public with sharing class MyCanvasListener 
implements Canvas.CanvasLifecycleHandler{
    public Set<Canvas.ContextTypeEnum> excludeContextTypes(){
        Set<Canvas.ContextTypeEnum> excluded = new Set<Canvas.ContextTypeEnum>();
        excluded.add(Canvas.ContextTypeEnum.ORGANIZATION);
        return excluded;
    }
    
    public void onRender(Canvas.RenderContext renderContext){
        System.debug('Canvas lifecycle called.');
    }
}
```

-   **[CanvasLifecycleHandler Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-canvas/canvaslifecyclehandler/apex-canvas-canvaslifecyclehandler-methods.md)**  


**See Also**  


-   [*Canvas Developer Guide*: Customizing Your App Lifecycle](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_customizing_app_lifecycle.htm)

