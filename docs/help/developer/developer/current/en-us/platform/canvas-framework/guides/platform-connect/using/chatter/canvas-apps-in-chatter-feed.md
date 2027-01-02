---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea9ebb434f88ae541a726d503c23e8221e692b4e533d45d81990be4e39c04fb
title: Canvas Apps in the Chatter Feed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-in-chatter-feed.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-chatter-feed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21fbe1dd75c8d28a4ab9561f1ffc4d3b5e169d81fd47b4ef28e952b8bed296c4
products:
  - Salesforce Platform
---

# Canvas Apps in the Chatter Feed

Canvas enables you to expose your canvas apps as feed items. The feed gives users information about what’s happening inside of Salesforce and information about records and groups they’re following.

Developers can use canvas apps in the feed to:

-   Post to the Chatter feed from a canvas app in the publisher or through Connect REST API or Connect in Apex.
-   Display a canvas app inside a Chatter feed item.

When you create a canvas app Chatter feed item, it contains a thumbnail image, a link title, and a description. In Salesforce Classic, when the user clicks on the link or the description, the canvas app opens up in the feed. If the user clicks the link again, the content is collapsed, giving users a seamless experience for working in their feed. In Lightning Experience, when the user clicks on the link or the description, the user is redirected to a dedicated canvas app page.

For example, you might have a canvas app that allows a user to log their hours worked. You can now programmatically create a feed item that displays a canvas app which shows the user their currently logged hours.

In addition, the feed item could display actions depending on the current user. So the canvas app could then post a feed item to the user’s manager, and the manager could approve or deny the hours logged. Since the content is served from the canvas app, the developer has full control over the behavior.

-   **[Chatter Feed Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-chatter-feed-context-considerations.md)**  


    When you display a canvas app inside of a feed item, the context information you receive from the signed request or from a `getContext()` call contains information specific to the feed:

-   **[Chatter Feed Canvas App Access Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-chatter-feed-app-access-considerations.md)**  


    When modifying a canvas app that appears in the feed, keep these considerations in mind:


**See Also**  


-   [Publisher Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-context-considerations.md)
-   [Canvas Apps in the Publisher](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-publisher.md)
-   [Chatter Feed Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-chatter-feed-context-considerations.md)

