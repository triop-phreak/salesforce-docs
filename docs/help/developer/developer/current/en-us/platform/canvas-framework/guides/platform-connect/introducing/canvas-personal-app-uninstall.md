---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ea3eed21ae4c93b4f1a926521e60421abcba23cb5995a3468be14b5adcd24b
title: Uninstalling a Canvas Personal App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/introducing/canvas-personal-app-uninstall.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-uninstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944d964b593478e882841564a5a9d0d869d4bb06918b13454d7295ecc37190d6
products:
  - Salesforce Platform
---

# Uninstalling a Canvas Personal App

When a user installs and allows a canvas personal app, a refresh token is created, which in turn generates an OAuth token. To stop end users from accessing the app, this refresh token must be revoked. This action effectively uninstalls the canvas personal app.

Here’s how a canvas personal app can be uninstalled.

-   The organization administrator removes the refresh token for one or all users in the organization via the Connected Apps OAuth Usage page in Setup.
-   End users revoke the canvas personal app from their Connected Apps list.
-   The administrator explicitly uninstalls the canvas personal app from the organization via the Manage Apps page in Setup. This action removes the app from the organization.

If an organization administrator disables canvas personal apps within the organization after a canvas personal app is installed, the canvas personal app continues to work. This is because the app’s version number and URL persist, regardless of how the organization preference for canvas personal apps is set.

However, the administrator can explicitly uninstall the app, completely removing it from use within the organization.

**See Also**  


-   [Signed Request Authentication](https://developer.salesforce.com/docs/platform/canvas-framework/using/canvas-app-signed-req-authentication.md)

