---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85199a131c036418b53d39a6ed193782eab3033d1bf007cbd7486c9af6a1a9e2
title: Launching an LWC Omniscript from a Vlocity or Custom Action on a Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_an_lwc_omniscript_from_a_vlocity_or_custom_action_on_a_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_a_vlocity_or_custom_action_on_a_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b6365732a62051d3807518566180a69e33bd445be53db3b1678e4faade19fab
description: For the managed package runtime, launch an LWC Omniscript from a card on a Community or Lightning page by configuring the URL of a Vlocity Action or Custom Action. Add a generated LWC OS component to a Community page when you do not need to pass custom parameters to the component, or add the component to a Lightning page with or without custom parameters. Add the Vlocity LWC Omniscript Wrapper component to a Community page when you need to pass parameters to the LWC Omniscript.
products:
  - Omnistudio
release: "264"
---
# Launching an LWC Omniscript from a Vlocity or Custom Action on a Card (Managed Package)

For the managed package runtime, launch an LWC Omniscript from a card on a Community or Lightning page by configuring the URL of a Vlocity Action or Custom Action. Add a generated LWC OS component to a Community page when you do not need to pass custom parameters to the component, or add the component to a Lightning page with or without custom parameters. Add the Vlocity LWC Omniscript Wrapper component to a Community page when you need to pass parameters to the LWC Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Using the generated LWC OS results in a boost in performance in Communities and in Lightning Experience.

To create or import a template, see [Creating a Template with the Template Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_template_with_the_template_designer.htm&release=264.0.0&type=5 "For the managed package runtime, customize the layout of a card state or card layout by creating custom templates for Omniscript elements or Cards Framework components with the Vlocity Template Designer.").

## Launching an LWC Omniscript with a Vlocity or Custom Action on a Lightning Page (Managed Package)

For the managed package runtime, to launch an LWC Omniscript from a card on a Lightning page:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to Vlocity Cards tab, open a card, and navigate to the **Actions** section of a card state:
    
    - To launch an LWC Omniscript with a Vlocity Action, select a reusable action from the picklist next to the **Add** button.
        
        - Click the link icon to open the Vlocity Action, and in the **Target URL** field, enter the relative path from the Vlocity Aura Wrapper section in your generated LWC OS.
    - To launch an LWC Omniscript with a Custom Action, click **Add Custom Action**.
        
        - In the **URL** field, enter the relative path from the Vlocity Aura Wrapper section in your generated LWC OS.
2. Add the generated LWC OS to a Lightning page.

## Launching an LWC Omniscript with a Vlocity or Custom Action on a Community Page (Managed Package)

For the managed package runtime, to launch an LWC Omniscript, without parameters, from a card on a Community page:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, Vlocity Cards supports launching an LWC Omniscript, with parameters, from a card on a Community page

1. Add your generated LWC OS to a Community page.
2. Go to Vlocity Cards tab, open a card, and navigate to the **Actions** section of a card state:
    
    - To launch an LWC Omniscript with a Vlocity Action, select a reusable action from the picklist next to the **Add** button.
        
        - Click the link icon to open the Vlocity Action, and in the **Target URL** field, enter the Community page URL hosting the generated LWC OS. For example, if your generated LWC OS is on a Community named AccountCommunity that has a page named AccountPage, your URL might look like:
            
            ```
            https://exampleURL.force.com/AccountCommunity/s/AccountPage
            ```
        
        For additional Vlocity Action configuration options, see [Adding a Vlocity Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add reusable actions to a card with Vlocity Actions to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications.").
    - To launch an LWC Omniscript with a Custom Action, click **Add Custom Action**.
        
        - In the **URL** field, enter the Community page URL hosting the LWC OS. For example, if your generated LWC OS is on a Community named AccountCommunity that has a page named AccountPage, your URL might look like:
            
            ```
            https://exampleURL.force.com/AccountCommunity/s/AccountPage
            ```
        
        For additional Custom Action configuration options, see [Adding a Custom Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options.").
3. Do the following:
    1. Add the **Vlocity LWC Omniscript Wrapper** component to a Community Page. See Adding an LWC Omniscript to a Community or Lightning Page.
    2. Go to Vlocity Cards tab, open a card, and navigate to the **Actions** section of a card state:
        
        - To launch an LWC Omniscript with a Vlocity Action, select a reusable action from the picklist next to the **Add** button, and click the link icon to open the Vlocity Action.
            
            - In the **Target URL** field, enter the configured URL with parameters to access the Vlocity Omniscript Wrapper component.
            - In the **Link Type** dropdown, select CommunityURL.
            
            For additional Vlocity Action configuration options, see [Adding a Vlocity Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add reusable actions to a card with Vlocity Actions to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications.").
        - To launch an LWC Omniscript with a Custom Action, click **Add Custom Action**.
            
            - In the **URL** field, enter the configured URL with parameters to access the Vlocity Omniscript Wrapper component.
            
            For additional Custom Action configuration options, see [Adding a Custom Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options.").