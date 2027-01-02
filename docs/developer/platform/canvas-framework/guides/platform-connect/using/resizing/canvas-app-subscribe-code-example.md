---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 859aa83c112160c4790d50d9dc140d61874bf716c67ad49dca2c4903e54ce8ef
title: Subscribing to Parent Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing/canvas-app-subscribe-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-subscribe-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd4450ae5c5a437f25d9dd18f63375a4b7c6d9e042d54615698dde793f4433ea
products:
  - Salesforce Platform
---

# Subscribing to Parent Events

The following code example shows how to call the `subscribe` method so that a canvas app can subscribe to parent events. This example handles the `onscroll` event that fires when the user scrolls in the parent window.


```java
//Subscribe to the parent window onscroll event.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    // Capture the onScrolling event of the parent window
    Sfdc.canvas.client.subscribe(sr.client,
        {name : 'canvas.scroll', onData : function (event) {
            console.log("Parent's contentHeight; " + event.heights.contentHeight);
            console.log("Parent's pageHeight; " + event.heights.pageHeight);
            console.log("Parent's scrollTop; " + event.heights.scrollTop);
            console.log("Parent's contentWidth; " + event.widths.contentWidth);
            console.log("Parent's pageWidth; " + event.widths.pageWidth);
            console.log("Parent's scrollLeft; " + event.widths.scrollLeft);
        }}
    );
});
```

**See Also**  


-   [Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resizing.md)

