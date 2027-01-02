---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd09a02499b0ad02ffa687708702fbb7f4354ee837f2bbf41529c801d8ec7f35
title: Chatter Feed Canvas App Access Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-chatter-feed-app-access-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-chatter-feed-app-access-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9f5f01b663b15857d00373f9bed1690bae29d0c52baa048990de1bbfdc296b
products:
  - Salesforce Platform
---

# Chatter Feed Canvas App Access Considerations

When modifying a canvas app that appears in the feed, keep these considerations in mind:

-   If the canvas app is deleted and that app is in feed items, those feed items will remain. If a user accesses one of those feed items, they’ll receive an error that the canvas app doesn’t exist.
-   If you remove a user’s access to a canvas app and that app is in feed items, those feed items will remain. If a user accesses one of those feed items, they’ll receive an error that they don’t have permissions to access the canvas app.
-   When creating a canvas app feed item either through a publisher action or through Connect REST API or Connect in Apex, Salesforce checks to see if the canvas app exists and if the user has permissions to it.

    -   If the canvas app doesn’t exist, the feed item can’t be created and an error is returned.
    -   If the canvas app exists, but the user attempting to create the feed item doesn’t have access to the canvas app, the feed item is created. However, the user won’t be able to view the feed item and an error is returned.
-   If the canvas app attempts to perform an action for which the user doesn’t have permissions, then that action will fail and the canvas app will receive an error. For example, if the app tries to create a Merchandise record but the user doesn’t have create permission on Merchandise, then the app will receive an error. The canvas app should then relay the error to the user.

**See Also**  


-   [Chatter Feed Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-chatter-feed-context-considerations.md)
-   [CanvasRequest](https://developer.salesforce.com/docs/platform/reference/canvas-request-object.md)

