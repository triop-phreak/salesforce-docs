---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baacc1c639090c90678c8e5c9e2c90f83639cef74a25ca16bb41f8e7511c9ba0
title: Navigate from a Flexcard with the Navigate Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_from_a_flexcard_with_the_navigate_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_from_a_flexcard_with_the_navigate_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a68992cce236adb285e8a664b412535336e88a1abe186c551ae4c3055d6d26ac
description: For the managed package runtime, navigate to an external web address, or within Lightning Experience, Lightning communities, or the Salesforce mobile app from a Navigate Action element on a Flexcard. For example, allow a user to navigate to a Policy record page by clicking an action element on a Flexcard that lists Account Policies.
products:
  - Omnistudio
release: "264"
---
# Navigate from a Flexcard with the Navigate Action (Managed Package)

For the managed package runtime, navigate to an external web address, or within Lightning Experience, Lightning communities, or the Salesforce mobile app from a Navigate Action element on a Flexcard. For example, allow a user to navigate to a Policy record page by clicking an action element on a Flexcard that lists Account Policies.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To create an email link, see [Create an Email Link from a Flexcard Navigation Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_link_from_a_flexcard_navigation_action.htm&release=264.0.0&type=5 "For the managed package runtime, enable your user to send an email from a link. Create an email link with the Navigate action element to open your user's default mail program.").

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Under Action Properties, expand the **Action** link.
3. Select **Navigate** from the **Action Type** dropdown.
4. Select a [page reference type](https://developer.salesforce.com/docs/component-library/documentation/lwc/reference_page_reference_type) from the **Target** dropdown.
5. To configure settings and options unique to your selected **Target**, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Beginning Spring '22:
    
    - If the **Target** is **App**, enter the **App Target** in the following formats: standard\_\_\[appName\] if it's a standard app; \[namespace\]\_\_\[appName\] if it's a custom app. For example, if your app target name is `accountList`, enter standard\_accountList or vloc\_accountList (where 'vloc' is the namespace).
    - If the **Target** is **Component**, enter the **Component Name** as \[namespace\]\_\_\[componentName\]. For example, enter vloc\_accountList, where 'vloc' is the namespace and 'accountList' is the name of the component
6. (Optional) To specify where to open the target page, select from the **Open Target In** dropdown:
    - **Current Window** — Replaces the current tab with the target page (default).
    - **New Tab/Window** — Opens the target page in a new tab.
7. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

What’s next: To style your action element, click **Style** to open the Style panel, and see [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").

- **[Create an Email Link from a Flexcard Navigation Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_link_from_a_flexcard_navigation_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable your user to send an email from a link. Create an email link with the Navigate action element to open your user's default mail program.