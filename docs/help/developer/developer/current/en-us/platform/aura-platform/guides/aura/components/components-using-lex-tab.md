---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16db82b7489c061d4176b7497c0db30c4d4aed702a49e6984f6760225be7ab68
title: Add Aura Components as Custom Tabs in a Lightning Experience App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-using-lex-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db45fbef7dad853b7f15aa78d57f4f7a7a817e76ed9f471b8b9ba657d805bb67
products:
  - Salesforce Platform
---

# Add Aura Components as Custom Tabs in a Lightning Experience App

Make your Aura components available for Lightning Experience users on desktop and in the Salesforce mobile app by displaying them in a custom tab in a Lightning Experience app.

Before you begin, ensure that your component is configured for custom tab usage. See [Configure Components for Custom Tabs](https://developer.salesforce.com/docs/platform/aura-platform/guide/components-using-lex-s1-config-tab.md).

Follow these steps to include your component in a Lightning Experience app and make it available to desktop and mobile users in your org.

1.  Create a custom tab for the component.


    1.  From Setup, enter `Tabs` in the Quick Find box, then select **Tabs**.

    2.  Click **New** in the Lightning Component Tabs related list.

    3.  Select the Lightning component that you want to make available to users.

    4.  Enter a label to display on the tab.

    5.  Select the tab style and click **Next**.

    6.  When prompted to add the tab to profiles, accept the default and click **Save**.

        Your Lightning component is now available from the All Items section of the App Launcher on desktop, and the All Items navigation menu item in the Salesforce mobile app.

2.  Add your Lightning components to a Lightning app’s navigation.


    1.  From Setup, enter `Apps` in the Quick Find box, then select **App Manager**.

    2.  Edit an existing app or create a new app.

    3.  On the Navigation Items screen, select your Lightning component tab from the Available Items list and move it to the Selected Items list.

    4.  Save the app.

3.  To check your output, navigate to the App Launcher in Lightning Experience on desktop or in the Salesforce mobile app. Select the custom app to see the components that you added.
