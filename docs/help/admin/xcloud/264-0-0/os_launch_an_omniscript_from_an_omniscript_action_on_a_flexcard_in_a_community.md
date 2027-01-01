---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ad48b4ec9b413eba9f9bcdb3af8be1114537b91bfc456668aa0820aeaa8c64
title: Launch an Omniscript from an Omniscript Action on a Flexcard in a Community (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_an_omniscript_from_an_omniscript_action_on_a_flexcard_in_a_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_omniscript_from_an_omniscript_action_on_a_flexcard_in_a_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25a63fa9ca7b87dafd81c5fa51cf3cfdd33324dc1f7a32245b5e9e7cd6a2949a
description: For the managed package runtime, launch an Omniscript from an Omniscript Action on a Flexcard in a Community. Launch an LWC or an Angular Omniscript.
products:
  - Omnistudio
release: "264"
---
# Launch an Omniscript from an Omniscript Action on a Flexcard in a Community (Managed Package)

For the managed package runtime, launch an Omniscript from an Omniscript Action on a Flexcard in a Community. Launch an LWC or an Angular Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Add and configure the Omniscript Action element on a Flexcard.

1. To launch an LWC Omniscript, perform the following tasks:
    
    1. Create a community page with the URL /lwcos. Enter any name as the Community page name. See [Creating Custom Pages with Community Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm&type=5&language=en_US).
        
        ![LWC OS Community page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwcos_community_page.png)
    2. Add a **Vlocity LWC Omniscript Wrapper** component to the /lwcos Community page.
    3. Add the card to the Community page that launches the action, such as the Home page or Record Detail page.
2. To launch an Angular Omniscript, perform the following tasks:
    
    1. Create a Community page with the URL /os. Enter any name for the page name. See [Creating Custom Pages with Community Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm&amp;type=5&language=en_US).
        
        ![OS community page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_community_page.png)
    2. Add a **Vlocity OS Player** component to the /os page.
    3. Add the card to a Community page from where you want your action to launch, such as the Home page or Record Detail page.