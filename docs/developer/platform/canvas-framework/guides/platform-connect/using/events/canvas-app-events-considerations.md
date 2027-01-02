---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f296c97d6df80295532fb7b42c66706ad31f71fc48ad542a6d298319d98a1e0
title: Canvas App Events Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/events/canvas-app-events-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-events-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c839fd25bab6ee916e88f78cd4adb8cb5fca1e5a32c3394cba6dfe6f3efc832
products:
  - Salesforce Platform
---

# Canvas App Events Considerations

Keep these considerations in mind when implementing canvas app events:

-   We recommend that you use a namespace when naming events, but it’s not required.
-   The event namespace is different than the organization namespace in Salesforce. However, if you use namespaces, we recommend that you make the event namespace the same as the organization namespace.
-   The namespace must be a string with no periods in it. For example, `my.name.space.statusChanged` is invalid. An example of a valid event name with a namespace is `mynamespace.statusChanged`.
-   These names are reserved and can’t be used as a namespace:

    -   canvas
    -   chatter
    -   force
    -   publisher
    -   salesforce
    -   sfdc
-   Events work only between canvas apps on the same page. If you have a canvas app on the Chatter tab, that app can’t subscribe to events published by a canvas app on a Visualforce page.
-   You can subscribe to more than one custom event in a `subscribe` call.
-   You can subscribe to only one Streaming API event in a `subscribe` call.
-   You can’t subscribe to a custom event and a Streaming API event with the same `subscribe` call.
-   If you define multiple events with the same name in an array, only the last event defined is available. In this example, the last event where the Status is Negotiating is the one that’s used.

    ```nolang
    Sfdc.canvas.client.subscribe(sr.client, [ 
    {
        name :"mynamespace.statusChanged",
        payload : {status : 'Closed'}
    },
    { 
        name:"mynamespace.statusChanged", 
        payload : {status : 'Negotiating'}
    ]);
    ```

    This is also true for Streaming API events.


**See Also**  


-   [Implementing Canvas App Events](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-events.md)

