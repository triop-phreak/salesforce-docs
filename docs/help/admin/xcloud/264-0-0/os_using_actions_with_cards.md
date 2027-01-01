---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 446a35af00df3dd1c75f2544efe27092c69ecfdbf05c7bdeebd17069867ad57f
title: Using Actions with Cards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_using_actions_with_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_using_actions_with_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4bdd77bc913eeffb097aa13006a4493275e2ab0636e8629d44f2e8e849da500
description: For the managed package runtime, cards use Vlocity Actions, OS Actions, and Custom Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, and so on.
products:
  - Omnistudio
release: "264"
---
# Using Actions with Cards (Managed Package)

For the managed package runtime, cards use Vlocity Actions, OS Actions, and Custom Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, and so on.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For LWC enabled cards, see [Using Actions with LWC Cards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_using_actions_with_lwc_cards.htm&release=264.0.0&type=5 "For the managed package runtime, LWC Cards use Vlocity Actions, OS Actions, Custom Actions, Smart Actions, and PubSub Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, launch an Integration Procedure, fire a pubsub event, and so on.").

- **Vlocity Actions**: Adds preconfigured actions created in the Vlocity Actions tool in your org. Vlocity Actions are reusable on multiple cards. See [Vlocity Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_actions.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity Actions are automatically generated URLS that launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.").
- **Custom Actions**: Create an action unique to the card state. A custom action is not reusable on other cards. See [Adding a Custom Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options.").
- **OS Actions**: Launch an Omniscript from your card state. See [Launching an Omniscript from an OS Action on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Beginning with the Vlocity Summer '19 release, launch an LWC Omniscript from an OS Action. See [Launching an LWC Omniscript from an OS Action on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.").

- **[Adding a Custom Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options.
- **[Adding a Vlocity Action to a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_action_to_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add reusable actions to a card with Vlocity Actions to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications.
- **[Configuring Action Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_action_options.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure additional options for Vlocity Actions, Omniscript Actions, and Custom Actions on a card state by enabling the **Action Options** feature.
- **[Displaying Conditional Actions on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_displaying_conditional_actions_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can use conditions to show or hide actions on a card based on the card data. For example, you can have a card display one set of actions for a Policy card when the Status is New, and a different set when the Status is not New. To do this, clone a state on the card, modify the actions, and use conditions to determine when to display each state.
- **[Launching an Omniscript from an OS Action on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.
- **[Launching an LWC Omniscript from an OS Action on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_an_os_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Vlocity Health Winter '18, Vlocity Cards contains a configurable Omniscript Action (OS Action). The OS Action simplifies the process to navigate to an Omniscript from a card action.
- **[Launching an LWC Omniscript from a Vlocity or Custom Action on a Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_a_vlocity_or_custom_action_on_a_card.htm&release=264.0.0&type=5)**  
    For the managed package runtime, launch an LWC Omniscript from a card on a Community or Lightning page by configuring the URL of a Vlocity Action or Custom Action. Add a generated LWC OS component to a Community page when you do not need to pass custom parameters to the component, or add the component to a Lightning page with or without custom parameters. Add the Vlocity LWC Omniscript Wrapper component to a Community page when you need to pass parameters to the LWC Omniscript.