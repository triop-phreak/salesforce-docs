---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022c48b7adc127ce9be1776010de81a48196b18f716262b58f07ba7290e9d235
title: Salesforce Mobile App Custom Icons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/chatter/canvas-apps-salesforce1-icon-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-icon-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 722c1910d2fc372b30a2f3af232311ef1c87cb6e2f9dcf4783c9467daa1cd2ae
products:
  - Salesforce Platform
---

# Salesforce Mobile App Custom Icons

Custom icons help distinguish your app in the Salesforce mobile app. If you don’t customize the icon for your app, you’ll get the default puzzle-piece icon.

You can customize the icon that is used in the Salesforce navigation menu. You set this icon in the Icon URL entry in the Basic Information section of the connected app settings for your canvas app. From Setup, enter `Apps` in the Quick Find box, then select **Apps** and click **Edit** for your connected app. The icon URL must be a secure HTTPS URL that points to an icon image file. The image file must be in the GIF, JPG, or PNG file format. For the Salesforce navigation menu, the icon cannot be larger than 60 pixels high by 60 pixels wide.

The custom icon that is used in the Salesforce navigation menu is also used in the Chatter tab and the Canvas App Previewer. If your canvas app will be shown in the navigation menu, we recommend that you use a 60x60 pixel size icon and let Salesforce automatically resize the icon to the smaller size that is needed for the Chatter tab and the Canvas App Previewer.

You can also customize the icon that is used in the Salesforce action bar and action menu for a canvas app. The action bar uses the custom icon set for the action that accesses the canvas app, not the custom icon that is associated with the connected app. You set the action icons by uploading a static resource file for your custom icon and then using this static resource as the icon for the global action. The static resource icon file should be in the PNG format, with a size of 120 pixels high by 120 pixels wide. See “Custom Icon Guidelines and Best Practices” in the [Salesforce Mobile App Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce1.meta/salesforce1/salesforce1_guide_introduction.htm) for more guidelines on custom action icons.

**See Also**  


-   [Canvas in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-in-salesforce1.md)
-   [Salesforce Mobile App Context Considerations](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-apps-salesforce1-context-considerations.md)

