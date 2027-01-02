---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e5d3da5a34bcd40843259a1b01d3abb054c9f555713f6e5f81a799c90e9b52
title: Set Canvas App Location and Create the Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-publisher-set-location.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-set-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46987ddd2aee7738daede61810494ba42f0c7ac46c664a565c5c95f5178197a7
products:
  - Salesforce Platform
---

# Set Canvas App Location and Create the Action

To add a canvas app to the publisher or action bar, you must set the location and create the action when you create the canvas app.

1.  In Salesforce, from Setup, enter `Apps` in the `Quick Find` box, then select **App Manager**.

2.  In the Connected Apps related list, click **New**. Fill out the basic fields for your canvas app. See [Use a Connected App](https://developer.salesforce.com/docs/platform/quick-start/quick-start-create-canvas-app.md).

3.  In the Canvas App settings, select **Canvas** and in the `Locations` field, select Publisher. You must select this location for your canvas app to appear in both the publisher in the full Salesforce site and in the action bar in the Salesforce mobile app.

4.  Select the `Create Actions Automatically` field. This creates a quick action for the canvas app.

5.  To hide the publisher header, which contains the "What are you working on?" text, select `Hide Publisher Header`. This hides the header in both the full Salesforce site and in the Salesforce mobile app.

6.  To hide the publisher **Share** button from users in both the full Salesforce site and in the Salesforce mobile app, select `Hide Publisher Share Button`. This checkbox is enabled only if `Hide Publisher Header` is selected.


For the canvas app to appear as an action, you must add the action to the global publisher layout. See “Customizing Global Publisher Layouts” in the Salesforce Help.

**See Also**  


-   [Where Canvas Apps Appear](https://developer.salesforce.com/docs/platform/introducing/canvas-apps-where-they-appear.md)
-   [Create the Action Manually](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-publisher-create-action.md)
-   [Canvas Apps in the Publisher](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-publisher.md)

