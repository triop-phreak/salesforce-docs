---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd193b4c63b12a128f4947f6f66b5598871082feb413dea8ca1d3cc1e1d53898
title: Configure Who Can Access the Installed Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start/quick-start-config-who-can-access-installed-canvas-app.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-config-who-can-access-installed-canvas-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dce9c258fdcc6a6d6e132162924e0e8a528da1204f8c01a41497f3581b1151f
products:
  - Salesforce Platform
---

# Configure Who Can Access the Installed Canvas App

You’ve installed the canvas app in your Salesforce organization, but no one can see it until you configure user access.

1.  In Salesforce, from Setup, enter `Connected Apps` in the `Quick Find` box, then select the option for managing connected apps.

2.  Click the Hello World app, and then click **Edit**.

3.  In the `Permitted Users` field, select Admin approved users are pre-authorized. Click **OK** on the pop-up message that appears.

4.  Click **Save**.

    Now you’ll define who can see your canvas app. This can be done using profiles and permission sets. In this example, we’ll allow anyone with the System Administrator to access the app.

5.  On the Connected App Detail page, in the Profiles related list, click **Manage Profiles**.

6.  Select the `System Administrator` profile and click **Save**.

7.  Click the Chatter tab.

8.  Click the Hello World link on the left.

    The app appears and you’ll see the message `Hello User.FullName`.


**See Also**  


-   [Quick Start—Advanced](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-intro.md)
-   [Install the Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-install-canvas-app.md)

