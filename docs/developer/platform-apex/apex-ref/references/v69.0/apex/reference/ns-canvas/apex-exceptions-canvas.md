---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83c21a68d488753355f18acdc65feb88a002458aa32d7cbba13170f4e787a10c
title: Canvas Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/apex-exceptions-canvas.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-exceptions-canvas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3454232504c65423c5318eb8f95434000961ec99b2b9be89096dba5baec775f
products:
  - Salesforce Platform
---

# Canvas Exceptions

The `Canvas` namespace contains exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `Canvas` namespace contains this exception:

|Exception|Description|
|---------|-----------|
|`Canvas.CanvasRenderException`|Use this class in your implementation of [Canvas.CanvasLifecycleHandler.`onRender(renderContext)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/canvaslifecyclehandler/apex-canvas-canvaslifecyclehandler-onrender.md). To show an error to the user in your `onRender()` implementation, throw a `Canvas.CanvasRenderException`, and the canvas framework will render the error message to the user.  This exception will be managed only within the `onRender()` method.|

## Example

The following example implementation of `onRender()` catches a CanvasException that was thrown because a canvas URL was set with a string that exceeded the maximum length. A CanvasRenderException is created and thrown to display the error to the user.


```apex
public with sharing class MyCanvasListener 
implements Canvas.CanvasLifecycleHandler {
    
    public void onRender(Canvas.RenderContext renderContext) {
        Canvas.ApplicationContext app = renderContext.getApplicationContext();

        // Code to generate a URL string that is too long

        // ...

        // Try to set the canvas app URL using the invalid URL string
        try {
            app.setCanvasUrlPath(aUrlPathThatIsTooLong);
        } catch (CanvasException e) {
            // Display error to user by throwing a new CanvasRenderException
            throw new Canvas.CanvasRenderException(e.getMessage());
        }
    }
}
```

See the [Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/) for additional examples that use CanvasRenderException.

