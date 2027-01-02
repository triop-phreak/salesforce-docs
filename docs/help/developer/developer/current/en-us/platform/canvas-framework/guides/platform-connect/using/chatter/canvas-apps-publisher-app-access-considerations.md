---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2277d41748088b40c1d1336bc1b1f983db758cf7a9f7fa8a22482c849457ab7f
title: Publisher Canvas App Access Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-publisher-app-access-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-app-access-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1128f95f747a1308b3e0e97cbc47abef423d7050622c1074cbfc6c4ed225ea20
products:
  - Salesforce Platform
---

# Publisher Canvas App Access Considerations

When modifying a canvas app that appears in the publisher, keep these considerations in mind:

-   If the canvas app has a quick action associated with it, then you can’t delete the canvas app or remove the Publisher location. You must first delete the quick action.
-   If the user doesn’t have access to the canvas app through profiles or permission sets and they select the app in the publisher, then they’ll receive an error.
-   If the canvas app attempts to perform an action for which the user doesn’t have permissions, then that action will fail and the canvas app will receive an error. For example, if the app tries to create a Merchandise record but the user doesn’t have create permission on Merchandise, then the app will receive an error. The canvas app should then relay the error to the user.

