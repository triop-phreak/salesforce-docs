---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7d9c8284aee3542bab49ae81860c553d3c0cd1f21258d304f6a68627a0862b
title: Create an Email Link from a Flexcard Navigation Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_email_link_from_a_flexcard_navigation_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_link_from_a_flexcard_navigation_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b50ca3eb0f09711a3d33dc3c9c42155fe293e5de805757b433eb6a53e13b4688
description: For the managed package runtime, enable your user to send an email from a link. Create an email link with the Navigate action element to open your user's default mail program.
products:
  - Omnistudio
release: "264"
---
# Create an Email Link from a Flexcard Navigation Action (Managed Package)

For the managed package runtime, enable your user to send an email from a link. Create an email link with the Navigate action element to open your user's default mail program.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Navigate** from the **Action Type** dropdown.
3. Select Web Page from the  **Target** dropdown.
4. Enter a `mailto` link in the **URL** field. For example, enter mailto:janedoe@acme.org. See [All About mailto: Links](https://css-tricks.com/all-about-mailto-links/).
5. To configure settings and options unique to your selected **Target**, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
6. (Optional) To open the target page in a new tab or window, select **New Tab/Window** from the **Open Target In** dropdown.
7. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

What’s next: To style your action element, click **Style** to open the Style panel, and see [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").