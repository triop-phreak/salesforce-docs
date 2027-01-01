---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 774579bf50058ddb396c3c52361029068245540df11e5cef01157e83a86faf1f
title: Vlocity Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 238b3c5f5c5e7db36d1fc077cd5102ed80e0302a5bb9d68b21342c092a96f61b
description: For the managed package runtime, Vlocity Actions are automatically generated URLS that launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.
products:
  - Omnistudio
release: "264"
---
# Vlocity Actions (Managed Package)

For the managed package runtime, Vlocity Actions are automatically generated URLS that launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The Vlocity Action API returns the actions associated with an object — see Action API. The icons, links, and display text enable users to invoke the action from the object context. See [Using Actions with Cards](https://help.salesforce.com/s/articleView?id=xcloud.os_using_actions_with_cards.htm&release=264.0.0&type=5 "For the managed package runtime, cards use Vlocity Actions, OS Actions, and Custom Actions to launch procedures. For example, a card can launch an Omniscript, run an Apex class, redirect to a URL endpoint, and so on.").

To configure Vlocity Actions, see [Configure a Vlocity Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_vlocity_action.htm&release=264.0.0&type=5 "For the managed package runtime, configure a Vlocity Action to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.").

- **[Configure a Vlocity Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_vlocity_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure a Vlocity Action to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.
- **[Update Filter Logic for Vlocity Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_filter_logic_for_vlocity_actions.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity Action filters and the Applicable Type setting determine which action appears for an instance of an object. You can use `AND` or `OR` conditions with the attributes in the Applicable Type setting. For example, `Applicable Type=Policy__c, Filter=PolicyType__c='Auto' AND Status__c='Active'`, means this action appears only on the Action toolbar for the Policies with policy type ='Auto' and status is 'active'.
- **[Update Profile Settings for Contract Actions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_profile_settings_for_contract_actions.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity Actions control the actions and operations that are allowed in each state on a particular Contract Document record. Vlocity Actions also control which users can perform actions and operations.
- **[Update the Link Type for an Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_link_type_for_an_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, use the Vlocity Action link type to filter Omniscript Actions.
- **[Target URL and URL Parameters (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_target_url_and_url_parameters_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications from a Vlocity Action, enter an Apex page, or a URL with parameters as the Target URL.
- **[Display Vlocity Actions with the Vlocity Action Toolbar (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_vlocity_actions_with_the_vlocity_action_toolbar.htm&release=264.0.0&type=5)**  
    For the managed package runtime, open Cards, Omniscripts, Experience Cloud site pages, web pages, documents, and external applications on a Lightning or Experience Cloud site record page.