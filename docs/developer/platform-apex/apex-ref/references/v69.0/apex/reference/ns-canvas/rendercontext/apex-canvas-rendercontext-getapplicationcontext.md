---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55f7f9784363b57c13f1fe3d83aca02809ee1eefd755fb1e2166c8bb3817199f
title: getApplicationContext()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/rendercontext/apex-canvas-rendercontext-getapplicationcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-rendercontext-getapplicationcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 932b5fba3828e543f34241380727b7d150183e9b3044a14a7d20e871b31468f5
products:
  - Salesforce Platform
---

# getApplicationContext()

Retrieves the application context information.

## Signature

`public Canvas.ApplicationContext getApplicationContext()`



## Return Value

Type: [Canvas.ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md)

## Usage

Use this method to get the application context information for your canvas app.

## Example

The following example implementation of the [CanvasLifecycleHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md) onRender() method uses the provided RenderContext to retrieve the application context information and then checks the namespace, version, and app URL.


```apex
public void onRender(Canvas.RenderContext renderContext){
    Canvas.ApplicationContext app = renderContext.getApplicationContext();
    if (!'MyNamespace'.equals(app.getNamespace())){
        // This application is installed, add code as needed
        ...
    }

    // Check the application version
    Double currentVersion = Double.valueOf(app.getVersion());

    if (currentVersion <= 5){
        // Add version specific code as needed
        ...
        // Tell the canvas application to operate in deprecated mode
        app.setCanvasUrlPath('/canvas?deprecated=true');
    }
}
```

