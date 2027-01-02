---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab72576ebe2e8fc846323f02f448ba82beae38a4c0f40a178bb3d275e0e2a410
title: Making an App a Canvas Personal App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/introducing/canvas-personal-app-create.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f181f52e45268fcf26f72355c3d27d9171e29d09ba1f2d888ceb8632cca64f49
products:
  - Salesforce Platform
---

# Making an App a Canvas Personal App

You can enable an app as a canvas personal app when you first create it, or make your existing canvas app a canvas personal app. This process involves ensuring that an org preference is active, and activating a setting on the app's Detail page.

**note:** In Spring '26, the ability to create new connected apps is disabled by default. We recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) for all new Canvas integrations. To enable creation of new connected apps, contact Salesforce Customer Support.

You can enable an existing connected app as a Canvas Personal app.

Before you begin, the admin for the app's destination org must enable canvas personal apps in that org. From Setup, enter `Connected Apps` in the `Quick Find` box, then select the option for managing connected apps.

1.  Open the connected app's Detail page in Setup.

    Enter `Connected Apps` in the `Quick Find` box and select the app you want to make a canvas personal app.

2.  In the **Locations** field, select **Chatter Tab**.

    Chatter Tab is the only location where a canvas personal app can appear.

3.  Under Canvas App Settings, select the **Enable as a Canvas Personal App** checkbox.

    This setting is available only when **Chatter Tab** is selected as the app's location.

    ![Enable as Canvas Personal App Setting](https://developer.salesforce.com/media/canvas-framework/dev_setting_canvas_personal_apps_192.png)


After you've created the canvas personal app and provided a link to it, end users can access the app and install it themselves.

**See Also**  


-   [Canvas Personal App Process](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-process.md)

