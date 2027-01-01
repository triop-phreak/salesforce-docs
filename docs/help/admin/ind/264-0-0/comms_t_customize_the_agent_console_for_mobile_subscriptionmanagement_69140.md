---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d7f2b3d8cbddd39e257837f986a452c7befeebfd16601692927da0bbc9e4ee7
title: Customize the Agent Console for Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_customize_the_agent_console_for_mobile_subscriptionmanagement_69140.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_agent_console_for_mobile_subscriptionmanagement_69140.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee90a826a42aef79adeba3680e04153581ebcfe748b0631f424bb1fe56bce8b
description: The agent console is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the agent console along with information about customizing various sections displayed in the agent console.
products:
  - Communications
release: "264"
---
# Customize the Agent Console for Multiplay Subscription Management (Managed Package)

The agent console is designed to be highly flexible to make it easy for you to extend and customize each section. Here's a list of the FlexCards used in the agent console along with information about customizing various sections displayed in the agent console.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- **[Components Used by the Agent Console in Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_components_used_by_the_agent_console_in_mobilesubscription_management_69144.htm&release=264.0.0&type=5)**  
    The agent console is built using FlexCards that use various Integration Procedures to fetch and save the required data. Here's information about the FlexCards used in each section or page of the agent console.
- **[Customize the Information Shown in the Overview Section (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_shown_in_the_overview_section_69480.htm&release=264.0.0&type=5)**  
    The Overview section provides an overview of the services associated with the account. By default, this section shows four services. Services that were modified most recently are shown. Each service is shown on a separate card, which displays:
- **[Customize the Information Shown in the Services Page and the Service Detail Page (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_information_shown_in_the_services_page_and_the_servicedetail_page_69500.htm&release=264.0.0&type=5)**  
    The Services section shows a list of all the services associated with the account, along with detailed information about each service. For product bundles, details about the child products are also shown.
- **[Set Up the Knowledge Base for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_the_knowledge_base_69675.htm&release=264.0.0&type=5)**  
    The Knowledge section of the agent console uses a standard implementation of Salesforce Knowledge. A few sample knowledge articles are provided so you can view the default functionality of Salesforce Knowledge.
- **[Set Up the Alerts Feature for Multiplay Subscription Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_the_alerts_feature_69681.htm&release=264.0.0&type=5)**  
    Alerts for fraudulent accounts in the Multiplay Subscription Management agent console uses a Salesforce flow named SFI\_CreateFraudRecordAlert.flow. You can replicate and extend the Alerts functionality to create any kind of alerts.