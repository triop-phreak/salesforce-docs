---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71868f8bfe18e2d9af72a86788603ad509729bbef7996f4cfc311ddf85f00016
title: Resizing a Canvas App in a Visualforce Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing-in-vf/canvas-app-vf-resize-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-resize-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e52f07931531beef4313d723efec6d004cdf4e1d8af18362f24f00d035ed78d
products:
  - Salesforce Platform
---

# Resizing a Canvas App in a Visualforce Page

The following code example shows how to call the `resize` method to explicitly set the height and width on a specific canvas app within a Visualforce page.


```java
    // Set the height and width explicitly and target a canvas app
    // Where 'mycanvas0' is the canvasId on the canvas component 
    // <apex:canvasApp canvasId="mycanvas0"/>
    var target = {canvas : "mycanvas0"};
    Sfdc.canvas.controller.resize( {height : "1000px", width : "900px"}, target);
```

The following code example shows how to call the `resize` method to set the height on all canvas apps within a Visualforce page.


```java
    //Set only the height on all canvas apps
    Sfdc.canvas.controller.resize( {height : "1000px"});

```

**See Also**  


-   [Using Events between a Visualforce Page and a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-vf-app-resizing.md)
-   [Publishing a Canvas Event from a Visualforce Page](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-publish-code-example.md)
-   [Subscribing to Events](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-subscribe-code-example.md)
-   [Unsubscribing from Events in a Visualforce Page](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-unsubscribe-code-example.md)

