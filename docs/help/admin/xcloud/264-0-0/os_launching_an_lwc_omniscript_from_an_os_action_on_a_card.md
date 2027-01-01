---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac117db915a633d69113914b9825aff705dbbfa71858e7d2d29d2771d1a5fba
title: Launching an LWC Omniscript from an OS Action on a Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e94f3a11d15e1233a5d9e422edbfdda2caa46fa2b59c930a3e59a58d653bb4a
description: For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.
products:
  - Omnistudio
release: "264"
---
# Launching an LWC Omniscript from an OS Action on a Card (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

OS Actions are not reusable. To create an action that launches the same LWC Omniscript from different cards, see [Using Actions with Cards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_using_actions_with_cards.htm&release=264.0.0&type=5 "For the managed package runtime, cards use Vlocity Actions, OS Actions, and Custom Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, and so on.").

- **[Launching an LWC Omniscript with an OS Action in Lightning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to launch an LWC Omniscript with an OS Action in Lightning:
- **[Launching an LWC Omniscript with an OS Action in a Community (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, Vlocity Cards supports launching an LWC Omniscript with an OS Action in a Community:
- **[Configuring an OS Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, set up an OS action.

## Launching an LWC Omniscript with an OS Action in Lightning (Managed Package)

For the managed package runtime, to launch an LWC Omniscript with an OS Action in Lightning:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Follow the instructions on [Configuring an OS Action](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.") on this page.
2. Add the card to a Lightning page. See [Adding a Vlocity Card to a Lightning or Community Page](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_card_to_a_lightning_or_community_page.htm&release=264.0.0&type=5 "For the managed package runtime, configure a Vlocity Cards Lightning component to render a Card Layout on a custom Lightning page or a Community page.").
3. (Optional) To reload the card when the LWC Omniscript updates, see [Reloading a Card After Updating an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reloading_a_card_after_updating_an_lwc_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, update information on a card after making a change to an LWC Omniscript by passing an event to the Omniscript in the URL parameter c__vlocEvents of an OS Action.").

## Launching an LWC Omniscript with an OS Action in a Community (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, Vlocity Cards supports launching an LWC Omniscript with an OS Action in a Community:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a community page with the URL /lwcos. Enter any name as the Community page name. See [Creating Custom Pages with Community Builder](https://help.salesforce.com/articleView?id=community_builder_create_page.htm&type=5&language=en_US).
    
    ![LWC OS Community page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwcos_community_page.png)
2. Add a **Vlocity LWC Omniscript Wrapper** component to the /lwcos Community page.
3. Add the card to the Community page that launches the action, such as the Home page or Record Detail page.
4. (Optional) Reload the card when the LWC Omniscript updates.

## Configuring an OS Action (Managed Package)

For the managed package runtime, set up an OS action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To set up an OS Action:

1. Open the Vlocity Cards tab, and click on a version of a card to open the Card Designer.
2. Click **Add OS Action** in the Actions section of a card state
3. In the **Id** field, enter a unique name to distinguish the action from other actions in the Card Designer.
4. In the **Display Name** field, enter the name that the action displays to the user.
5. Click in the **Omniscript** typeahead field to choose an active Omniscript from the drop-down list. Beginning with Vlocity Insurance and Health Winter '20 , the Omniscripts are listed as `Type/SubType/Language`. For example, if you select CustomerInteractionAccountCMT/Creation/English, the Type is the Omniscript name CustomerInteractionAccountCMT, the SubType is Creation, and the Language is English.
6. (Optional) Enter values for these properties:
    
    - **Action Options**: To add custom parameters, set conditions for when the OS Action displays, and configure optional settings for LWC enabled cards, select this checkbox.
    - **Icon**: Select a Vlocity icon or an [SLDS icon](https://www.lightningdesignsystem.com/icons/) to display next to the action link. For a complete list of Vlocity Icons, go to the Vlocity Actions tab, open any action, and click the Vlocity Icons header label to reveal the list of icons.
    - **Open URL in**: Select **Current Window** or **New Tab/Window** to indicate where to open the target URL.
    - **Visualforce Page**: Choose a Visualforce page to display the Omniscript on a custom page. For example, if you have a custom template for your Omniscript, you might create a custom page to display it.
    - **Layout**: Select the **Lightning** or **Newport** for the layout. This feature works for Angular Omniscripts only.
    - **LWC Enabled**: If the selected Omniscript is an LWC OS, this checkbox is automatically selected.
    - When **LWC Enabled** is checked, enter values for these properties:
        
        - **Context Id**: Enter the sObject's ContextId associated with your Omniscript. For example, if your LWC Omniscript updates account information, your context Id is an account record ID.
        - **Console Tab Icon**: Select a Vlocity icon or an [SLDS icon](https://www.lightningdesignsystem.com/icons/) to display in the subtab of a console after the OS action link is clicked. For example, select standard:account for an Omniscript that updates account information.
            
            ![Console tab icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/console_tab_icon.png)
        - **Console Tab Label**: Enter the visible label of the Console Tab Icon. For example, Update Account.
            
            ![Console tab label](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/console_tab_label.png)