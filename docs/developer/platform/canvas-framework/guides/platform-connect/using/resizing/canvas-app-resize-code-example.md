---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c1381405c7898ae147487838e7a787f9bfbbf10323d6936eedfd150719fb5b2
title: Explicitly Resizing a Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing/canvas-app-resize-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resize-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6a92076d59e91d5986490dc1258170c0e72d6f7ea48cf5d3d527977b923d98b
products:
  - Salesforce Platform
---

# Explicitly Resizing a Canvas App

The following code example shows how to call the `resize` method to resize a canvas app. If you don’t specify the height and width parameters, the parent window attempts to determine the height of the canvas app based on its content and then set the iFrame width and height accordingly.


```java
// Automatically determine the size.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.resize(sr.client);
});

// Set the height and width explicitly.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.resize(sr.client, {height : "1000px", width : "900px"});
});

// Set only the height.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.resize(sr.client, {height : "1000px"});
});

```

**See Also**  


-   [Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resizing.md)
-   [Automatically Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-autogrow-code-example.md)
-   [Getting the Size of a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-size-code-example.md)

