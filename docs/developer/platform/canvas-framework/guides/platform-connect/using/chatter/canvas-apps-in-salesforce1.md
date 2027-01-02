---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45e85e5556a47d6800b1a8ae9911c9cd9b21a1b16e234aa66854771ddfc10099
title: Canvas in the Salesforce Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-in-salesforce1.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-salesforce1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7816e59690acfff5aaca53d284ea7ba7e80560ce9f855cff04767fb2626212cc
products:
  - Salesforce Platform
---

# Canvas in the Salesforce Mobile App

Canvas enables you to expose your canvas apps in the Salesforce mobile app. The Salesforce mobile app is Salesforce on the go. This enterprise-class mobile app gives you real-time access to the same information that you see in the office, but it’s organized for getting work done when you’re away from your desk. Just like in the full Salesforce site, users can access publisher and Chatter feed items, including Canvas apps.

Developers can use canvas apps in the Salesforce mobile app to:

-   Expose a canvas app as an action. An icon indicates a canvas app. You can use either the default puzzle icon or upload a custom icon for the related action.
-   Post to the feed from a canvas app in Salesforce or through Connect REST API or Connect in Apex.
-   Display a canvas app inside a feed item from within the Salesforce mobile app. An icon indicates a canvas app. You can use either the default puzzle icon or provide a thumbnail URL in the feed item to display a custom icon.
-   Add a canvas app as an option in the navigation menu. An icon indicates a canvas app. You can use the default puzzle icon or provide a custom icon URL in the connected app settings of your canvas app.

    **note:** Canvas apps don’t appear in the app navigation menu in Salesforce for Android. To see canvas apps in the navigation menu, log in to Salesforce mobile web.


For example, you might have a canvas app that warehouse employees use to process orders on a mobile device. You can create an action that accesses the app from the icon of the device, allowing employees to pull up a list of customer orders. After an order is processed, the app sets the order status in Salesforce and posts a feed item to the associated customer account.

Users can still access your canvas app from within Salesforce on a desktop machine. The additional functionality for mobile devices that Salesforce offers doesn’t impact or limit existing functionality.

-   **[Set Canvas App Location and Add it to the Navigation Menu](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-set-location.md)**  


    To add a canvas app to appear in the Salesforce mobile app navigation menu, you must set the location and add it to the mobile navigation.

-   **[Salesforce Mobile App Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-context-considerations.md)**  


    Keep these considerations in mind when you display a canvas app inside of the Salesforce mobile app.

-   **[Salesforce Mobile App Access Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-app-access-considerations.md)**  


    Keep these considerations in mind when modifying a canvas app that appears in the Salesforce mobile app.

-   **[Salesforce Mobile App Custom Icons](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-icon-considerations.md)**  


    Custom icons help distinguish your app in the Salesforce mobile app. If you don’t customize the icon for your app, you’ll get the default puzzle-piece icon.

-   **[Salesforce Mobile App Navigation Methods for Use with Canvas Apps](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-navigation-methods.md)**  


    The Canvas framework includes methods that you can use to smoothly integrate navigation between a canvas app and the Salesforce mobile app, without needing to use Visualforce.


**See Also**  


-   [Canvas Apps in the Publisher](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-publisher.md)
-   [Canvas Apps in the Chatter Feed](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-chatter-feed.md)
-   [Salesforce Mobile App Access Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-app-access-considerations.md)
-   [Salesforce Mobile App Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-context-considerations.md)
-   [Salesforce Mobile App Custom Icons](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-icon-considerations.md)

