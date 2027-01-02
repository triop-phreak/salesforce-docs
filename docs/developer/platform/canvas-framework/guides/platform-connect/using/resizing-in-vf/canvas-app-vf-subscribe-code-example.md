---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 749793f952fad439554ba654c7bbf72077d23c67610aed6f5dbbf1642bb0b22d
title: Subscribing to Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing-in-vf/canvas-app-vf-subscribe-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-subscribe-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff31946525a3f50495491fe34c1a9a3d9ae00e56e4c2a1ee7171b88fefbb0f67
products:
  - Salesforce Platform
---

# Subscribing to Events

The following code example shows how to call the `subscribe` method within a Visualforce page to subscribe to specified events published from a canvas app.

```java
// Subscribe to a single event.
Sfdc.canvas.controller.subscribe({name : 'mynamespace.myevent0', 
                                  onData : function (e) {}});

// Subscribe to multiple events in a single call.
Sfdc.canvas.controller.subscribe([
    {name : 'mynamespace.myevent1', onData : function(e) {}},
    {name : 'mynamespace.myevent2', onData : function(e) {}}
]);

```

**See Also**  


-   [Using Events between a Visualforce Page and a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-vf-app-resizing.md)
-   [Publishing a Canvas Event from a Visualforce Page](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-publish-code-example.md)
-   [Resizing a Canvas App in a Visualforce Page](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-resize-code-example.md)
-   [Unsubscribing from Events in a Visualforce Page](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-vf-unsubscribe-code-example.md)
-   [Implementing Canvas App Events](https://developer.salesforce.com/docs/platform/canvas-framework/events/canvas-app-events.md)

