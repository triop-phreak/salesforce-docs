---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbf61b47e3362b02389b589653db1a126bad51e1b684ca9295579bb82e704bd5
title: Customize Your Multiplay Subscription Management Implementation (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_your_mobile_subscription_managementimplementation_69131.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_your_mobile_subscription_managementimplementation_69131.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99eebe6935f48aca44a384020bf43d40e8a684340e52ce75169c7ecb23fe814c
description: All Multiplay Subscription Management workflows are available with default configuration and functionality. Depending on your business requirements, you might want to customize some of the workflows to provide specific functionality.
products:
  - Communications
release: "264"
---
# Customize Your Multiplay Subscription Management Implementation (Managed Package)

All Multiplay Subscription Management workflows are available with default configuration and functionality. Depending on your business requirements, you might want to customize some of the workflows to provide specific functionality.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

This section provides detailed information about the core components that are used in Multiplay Subscription Management as well as information about the integration with Matrixx using Matrixx APIs. This section also describes the built-in frameworks used by Multiplay Subscription Management.

Use this information to help you to design and implement extensions, modifications, and customizations to the default functionality of Multiplay Subscription Management.

- **[Customize the Agent Console for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_agent_console_for_mobile_subscriptionmanagement_69140.htm&release=264.0.0&type=5)**  
    The agent console is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the agent console along with information about customizing various sections displayed in the agent console.
- **[Customize the Customer Self-Service Portal for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_customer_self_service_portal__69754.htm&release=264.0.0&type=5)**  
    The customer self-service portal is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the customer self-service portal along with information about customizing various sections displayed in the customer self-service portal.
- **[Customize the Next Best Action Section of the Agent Console (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_next_best_action_section_of_the_agent_console_70688.htm&release=264.0.0&type=5)**  
    In Multiplay Subscription Management, use Einstein Discovery and Tableau CRM to analyze subscriber data and calculate a churn score. The churn score indicates how likely it is that a subscriber will terminate their subscription in the next three months.
- **[Custom Metadata Types and Records Used in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_custom_metadata_types_and_records_used_in_mobilesubscription_management_71062.htm&release=264.0.0&type=5)**  
    In Multiplay Subscription Management, we use specific custom metadata types and records to do several different things. We use some of the custom metadata records to hold org-specific information such as profile IDs, the site URL, and so on. We use a different type of custom metadata to specify things like the actions listed in the Actions menu on the agent console and in the customer portal. We also use custom metadata to represent the product model so that it can be understood by the abstraction framework.
- **[Matrixx APIs for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_matrixx_apis_for_mobile_subscriptionmanagement_80384.htm&release=264.0.0&type=5)**  
    Multiplay Subscription Management uses Matrixx Online Charging System (OCS) for mobile subscriptions. Various workflows require integration with an associated Matrixx instance using Matrixx APIs.
- **[Abstraction Framework for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_abstraction_framework_80615.htm&release=264.0.0&type=5)**  
    The abstraction framework is a blackbox service that provides an interface between the Multiplay Subscription Management product model and the core components (such as the OmniScripts and Integration Procedures) that interact with the product model.
- **[Eligibility Framework in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_eligibility_framework_in_mobile_subscriptionmanagement_83031.htm&release=264.0.0&type=5)**  
    Subscribers can buy add-ons, top up their subscription, or activate and deactivate services only if their account status is active and the corresponding SIM card is not suspended. Other subscriber requests could be subject to other preconditions or rules, which could vary depending on the use case and your business processes.
- **[Add, Modify, or Remove Items from the Actions Menus on the Agent Console (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_items_from_the_actions_menus_on_the_agentconsole_71445.htm&release=264.0.0&type=5)**  
    On the agent console, you can see an **Actions** menu in the customer's account section and another **Actions** menu in the subscriptions section. Launching a workflow from the account section allows you to select the subscription that you want to act on, while launching a workflow from the subscription section enables you to act on the relevant subscription directly.
- **[Add, Modify, or Remove Workflows on the Customer Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_addmodifyor_remove_workflows_on_the_customer_portal_71553.htm&release=264.0.0&type=5)**  
    On the customer portal, workflows available to logged in subscribers are listed on the right. Clicking one of these workflows launches the associated OmniScript. The workflows listed here and the OmniScript launched by each workflow are determined by custom metadata records in your org.
- **[Create Agent Users with a Custom Profile (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_agent_users_with_a_custom_profile_71644.htm&release=264.0.0&type=5)**  
    When you get started with Multiplay Subscription Management, the recommended default configuration sets you up to create agent users with the Service Agent profile. In your org, workflows are executed based on the permissions associated with that profile. However, depending on your business requirements, you might want to associate a different profile with the agent users in your org. Here's how you can do that.
- **[Enable or Disable the Demo Flag (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_or_disable_the_demo_flag_71749.htm&release=264.0.0&type=5)**  
    In Multiplay Subscription Management the Demo\_Flag custom metadata record is used to let you run certain workflows in demo mode. When you enable the demo flag, you can run the cash and voucher top-up workflows without connecting to a Matrixx instance. In this scenario, balances are displayed based on static, demo data.
- **[Enable or Disable Subscription Tracking on Products (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_or_disable_subscription_tracking_on_products_71804.htm&release=264.0.0&type=5)**  
    Multiplay Subscription Management lets you enable or disable the use of subscriptions to track assets. Subscription tracking determines whether assets or subscriptions are used to show information and drive workflows.
- **[Customize Guided Selling in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_customize_guided_selling_in_mobile_subscription_management.htm&release=264.0.0&type=5)**  
    The Guided Selling flow is highly customizable, such as the information displayed, the stored information, selection criteria, and so on. The Guided Selling flow has two primary subflows: