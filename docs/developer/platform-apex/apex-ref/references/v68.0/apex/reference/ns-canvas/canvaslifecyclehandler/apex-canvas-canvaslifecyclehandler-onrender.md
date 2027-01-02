---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b44b93fa8e1c68daece4a458524018488b27ed1a5f81466ec51b766d540fb7b5
title: onRender(renderContext)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/canvaslifecyclehandler/apex-canvas-canvaslifecyclehandler-onrender.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-canvaslifecyclehandler-onrender.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82e323f8273046a5909139ab909527fd5760a23a45d982d77898aad53f259ffd
products:
  - Salesforce Platform
---

# onRender(renderContext)

Invoked when a canvas app is rendered. Provides the ability to set and retrieve canvas application and environment context information during the application render phase.

## Signature

`public void onRender(Canvas.RenderContext renderContext)`



## Parameters

-   **_renderContext_**:

    Type: [Canvas.RenderContext](https://developer.salesforce.com/docs/platform/apex-ref/references/rendercontext/apex-interface-canvas-rendercontext.md)


## Return Value

Type: Void

## Usage

If implemented, this method is called whenever the canvas app is rendered. The implementation can set and retrieve context information by using the provided Canvas.RenderContext.

This method is called whenever signed request or context information is retrieved by the client. See the [Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/) for more information on signed request authentication.

## Example

This example implementation prints ‘Canvas lifecycle called.’ to the debug log when the canvas app is rendered.


```apex
public void onRender(Canvas.RenderContext renderContext) {
    System.debug('Canvas lifecycle called.');
}

```

**See Also**  


-   [*Canvas Developer Guide*: Controlling App Behavior](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_controlling_app_behavior.htm)

