---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 433b403d8c5d87bf357b2d5cc629794560217dcefc7c1ed99e03ae294b4a5024
title: Salesforce Mobile App Access Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-salesforce1-app-access-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-app-access-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 343d482397e2ac3930780c7bac11f9f7bc2f5dcf7d675aad5e263ea6aafc9a69
products:
  - Salesforce Platform
---

# Salesforce Mobile App Access Considerations

Keep these considerations in mind when modifying a canvas app that appears in the Salesforce mobile app.

By necessity, the Salesforce mobile app layout is different than the full Salesforce site layout that you’re used to. Remember the following when creating a canvas app for use in the Salesforce mobile app.

-   Because canvas apps are designed to display your third-party application inside of Salesforce, the device must have access to your canvas app URL. If your app is only accessible behind a firewall, the mobile device must be behind the firewall, too. If users don’t have access to the canvas URL, they receive an error—possibly a 404 or 500 error.
-   When accessing your canvas app as an action, if the canvas app uses the “What are you working on” header, the header is fixed at the top of the page and your canvas app scroll area falls below the header text box.
-   The canvas app link and description in the feed might display fewer characters than what is displayed in the full Salesforce site.
-   Depending on the device you use, the feed screen can change if the device is rotated. Your canvas app should support rotation if possible. Use the orientation event to handle changes in device orientation.
-   The heights used in the Salesforce mobile app and the full Salesforce site are different. Use the Dimensions object in the signed request to render your actions correctly in the publisher.
-   In the action menu, long action labels might be truncated.
-   The feed layout is different than that of the full Salesforce site. Instead of an app opening in the feed, a page opens that displays the canvas app on the entire screen. To return to the Salesforce mobile app, tap ![The back arrow.](https://developer.salesforce.com/media/canvas-framework/sfdc1_back_arrow.png).
-   When you view the action bar or Feed, the default Canvas puzzle icon displays for canvas apps. You can override this default action icon with an image you provide.
-   When a canvas app appears as an option in the navigation menu, the default Canvas puzzle icon is used. You can customize the icon in the connected app settings of your canvas app.
-   Canvas apps aren’t available when the user accesses Salesforce offline.

**See Also**  


-   [Canvas in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-salesforce1.md)
-   [Salesforce Mobile App Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-context-considerations.md)
-   [Salesforce Mobile App Custom Icons](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-icon-considerations.md)
-   [Dimensions](https://developer.salesforce.com/docs/platform/reference/dimensions-object.md)
-   [Handling Orientation Changes in Your Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/resizing/canvas-app-orientation-code-example.md)
-   [Alternatives to Cookies for User Tracking](https://developer.salesforce.com/docs/platform/canvas-framework/canvas-app-iframe-considerations.md)

