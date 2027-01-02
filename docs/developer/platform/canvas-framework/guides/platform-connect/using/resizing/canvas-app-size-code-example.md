---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a90d588f0bba21a4200d828a2939f67a983f1ae9f35e44fe8087a5fec61be5
title: Getting the Size of a Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing/canvas-app-size-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-size-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f89384919d2b28875bce6b30fa6572117106bb15b604ca8da64dc939fe2b0c
products:
  - Salesforce Platform
---

# Getting the Size of a Canvas App

The following code example shows how to call the `size` method to get the size of the canvas app. The `console.log` function outputs the frame sizes so you can see the sizes change as you resize the canvas app.


```java
// Get the canvas app sizes in the sizes object.
var sizes = Sfdc.canvas.client.size();

console.log("contentHeight; " + sizes.heights.contentHeight);
console.log("pageHeight; " + sizes.heights.pageHeight);
console.log("scrollTop; " + sizes.heights.scrollTop);
console.log("contentWidth; " + sizes.widths.contentWidth);
console.log("pageWidth; " + sizes.widths.pageWidth);
console.log("scrollLeft; " + sizes.widths.scrollLeft);

// Resize the canvas app.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.autogrow(sr.client);
});
```

**See Also**  


-   [Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resizing.md)
-   [Subscribing to Parent Events](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-subscribe-code-example.md)

