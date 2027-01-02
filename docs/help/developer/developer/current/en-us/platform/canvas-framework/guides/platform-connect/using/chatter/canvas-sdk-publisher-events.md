---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 471359ab36b2f29f7c4acbd4b3f9d4cd4854405722d8dc55bc0e81d41545d1ac
title: Canvas SDK Publisher Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-sdk-publisher-events.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-sdk-publisher-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aee92297798849173f8b69cde9dbf6b8bbbed556a6f8e09dbdf3f19fb0fc365f
products:
  - Salesforce Platform
---

# Canvas SDK Publisher Events

When you expose a canvas app in the publisher, you can use well-defined events to enable communication between the canvas app and the publisher.

Your canvas app can subscribe and publish these events to more tightly integrate with the publisher framework. For example, you can activate the standard Chatter `Share` button to post a Chatter feed item. You can also access the post text that the user enters in the `What are you working on?` field in the publisher and combine that with content from your app.

|Field|Description|
|-----|-----------|
|`publisher.clearPanelState`|Fired by the publisher when the canvas app is deactivated or hidden. This can happen when the user selects a different application in the publisher or after the Share button has been clicked. A Visualforce page can also listen for this event.|
|`publisher.failure`|Fired by the publisher when an error condition is encountered, such as when the feed text is too long, the canvas app you're attempting to publish to the feed doesn't exist, or the canvas app URL is invalid. The canvas app should listen for this event and alert the user that an error occurred and the post didn't get created.|
|`publisher.getPayload`|Fired by the publisher when the Share button is clicked. The payload contains information such as the text entered into the `What are you working on?` field and who the feed item is being shared with.|
|`publisher.setupPanel`|Fired by the publisher when the Chatter feed page is initially loaded.|
|`publisher.setPayload`|Fired by the canvas app to indicate to the publisher that the content being sent to the publisher should be shared in the feed item. This event is in response to `publisher.getPayload` and contains information about the feed item you're trying to create. You can create three feed item types: `TextPost`, `LinkPost`, or `CanvasPost`.|
|`publisher.setValidForSubmit`|Fired by the canvas app to indicate to the publisher that the canvas app is ready to submit a payload. After this event fires, the Share button becomes active.|
|`publisher.showPanel`|Fired by the publisher when the user selects a canvas app in the publisher. This event indicates that the canvas app is being displayed. A Visualforce page can also listen for this event.|
|`publisher.success`|Fired by the publisher after the Share button is clicked and data is successfully submitted.|

Example `publisher.setValidForSubmit` code that enables the Share button:

```nolang
$$.client.publish(sr.client, 
    {name : 'publisher.setValidForSubmit', 
        payload : true});
```

## Sequence of Publisher Events

Here's the order of publisher events from the perspective of the canvas app:

1.  The canvas app listens for `publisher.setupPanel`.
2.  The canvas app listens for `publisher.showPanel`.
3.  The user interacts with the canvas app, for example, clicks a button or enters some text. The canvas app does any validation required and then fires `publisher.setValidForSubmit`. As a result, the publisher then enables the Share button.
4.  The canvas app listens for `publisher.getPayload`.
5.  The canvas app fires `publisher.setPayload`.
6.  The canvas app listens for `publisher.success`.
7.  The canvas app listens for `publisher.failure`.
8.  The canvas app listens for `publisher.clearPanelState`.

**See Also**  


-   [Create the Action Manually](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-create-action.md)
-   [Publisher Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-context-considerations.md)

