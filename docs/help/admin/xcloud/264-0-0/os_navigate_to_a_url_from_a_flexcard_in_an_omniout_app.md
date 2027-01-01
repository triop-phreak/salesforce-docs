---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f7741cfbff3ff92765c28064e6a576de4165525dcfea6015fc4e12c571c6c84
title: Navigate to a URL from a Flexcard in an OmniOut App (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_url_from_a_flexcard_in_an_omniout_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_url_from_a_flexcard_in_an_omniout_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc104532fdfb56f4d1e70f65706d4e35f98aab2c68c6db46765bcf2f36424ef1
description: For the managed package runtime, direct users to different URLs from a Flexcard in an OmniOut app using the Navigate action type. OmniOut for Flexcards supports only the Web Page target type. Application authors must decide how to handle the generated URLs based on the project's unique requirements.
products:
  - Omnistudio
release: "264"
---
# Navigate to a URL from a Flexcard in an OmniOut App (Managed Package)

For the managed package runtime, direct users to different URLs from a Flexcard in an OmniOut app using the Navigate action type. OmniOut for Flexcards supports only the Web Page target type. Application authors must decide how to handle the generated URLs based on the project's unique requirements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To navigate to a URL from an Omniscript in an OmniOut app, see [Navigate to a URL from an Omniscript in an OmniOut App (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_url_from_an_omniscript_in_an_omniout_app.htm&release=264.0.0&type=5 "For the managed package runtime, direct users to different URLs from an Omniscript in an OmniOut app using the Navigate Action. Configure endpoints in the Navigate Action and create redirects for the URLs in your OmniOut app. OmniOut supports all Navigate Action types, including URL generation and browser location updates. Application authors must decide how to handle the generated URLs based on the project's unique requirements.").

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select Navigate as the **Action Type**.
3. Select Web Page as the **Target Type**. See [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/reference_page_reference_type).
4. Enter the URL in the **URL** field.
5. (Optional) To open the target page in a new tab or window, select **New Tab/Window** from the **Open Target In** dropdown.
6. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

What’s next: [Move OmniOut into Your App (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_move_omniout_into_your_app.htm&release=264.0.0&type=5 "For the managed package runtime, generate a compiled dist folder to move OmniOut into your app project before deploying your app to a content management system.").