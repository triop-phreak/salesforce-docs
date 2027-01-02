---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 979e1e48bdcf1ebe1d7f73799b4f7db293974e8986d7f33dc8ca48c1da518d33
title: Add Components as Custom Tabs in a Lightning Experience App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-custom-tab-lex.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e592b9efedbae06c07e0b16a795c1a43615eba47de39da1f5d41443f092bb323
products:
  - Salesforce Platform
---
# Add Components as Custom Tabs in a Lightning Experience App

Make a Lightning web component available in a custom tab, so that it’s accessible in Lightning Experience, both on desktop and in the Salesforce mobile app.

To configure a Lightning web component to be used as a custom tab, see [Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/lwc/use/use-config-custom-tab.md).

To include your component in a Lightning Experience app and make it available to desktop and mobile users in your org, follow these steps.

1.  Create a custom tab for the component.

    1.  From Setup, enter `Tabs` in the Quick Find box, then select **Tabs**.

    2.  Click **New** in the Lightning Component Tabs related list.

    3.  Select the Lightning component that you want to make available to users.

    4.  Enter a label to display on the tab.

    5.  Select the tab style and click **Next**.

    6.  When prompted to add the tab to profiles, accept the default and click **Save**.

        Your Lightning component is now available from the All Items section of the App Launcher on desktop, and the All Items navigation menu item in the Salesforce mobile app.

2.  Add your Lightning component to a Lightning app’s navigation.

    1.  From Setup, enter `Apps` in the Quick Find box, then select **App Manager**.

    2.  Edit an existing app or create an app.

    3.  On the Navigation Items screen, select your Lightning component tab from the Available Items list and move it to the Selected Items list.

    4.  Save the app.

3.  Check your output.

    1.  Navigate to the App Launcher in Lightning Experience on desktop or in the Salesforce mobile app.

    2.  Search for the custom app name and click it.

    3.  See the component that you added.

**See Also**

- [Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab.md)
