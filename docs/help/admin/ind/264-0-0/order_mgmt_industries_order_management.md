---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 793fedbf2882ecf044b71a023cc00c6ba25dadbfcec82c1781f82f6c5cefd1b8
title: Industries Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_industries_order_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_industries_order_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74c85ce4f4d9e8c2b16d072e7f9ca7dcab638f3040c6f3c2148fc8cb68c39855
description: Industries Order Management (also called Order Management, IOM or just OM) is a product module that delivers best-in-class, next-generation order management capabilities to communications, media and energy companies.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Industries Order Management

Industries Order Management (also called Order Management, IOM or just OM) is a product module that delivers best-in-class, next-generation order management capabilities to communications, media and energy companies.

It is based on a framework that provides a seamless user experience across all order management-related modeling and runtime functions and uses a single Master Data Model (MDM) paradigm with supporting tools to enable users to collaborate in real-time.

Order Management provides a wide array of both next-generation and traditional order management capabilities on this architecture, including:

- Commercial and technical order decomposition
- Order orchestration based on dynamically generated workflows
- Connection handling
- Automated, manual and fallout management capabilities
- Order handling and life cycle management
- Visualization of fulfillment flows by CSRs, Fulfillment Operators and other users.

For information on Order Management performance and order volumes, see [Application Constraints](https://help.salesforce.com/s/articleview?id=ind.comms_application_constraints.htm).

- **[What's New in Industries Order Management for Winter '24](https://help.salesforce.com/s/articleView?id=ind.whats_new_in_industries_order_management_for_winter_24.htm&release=264.0.0&type=5)**  
    This section provides a summary about the new features and enhancements for Industries Order Management. This section provides a summary about the new features and enhancements for Industries Order Management. Check back frequently as this page is updated on a regular basis, in between releases.
- **[The Industries Order Management Solution](https://help.salesforce.com/s/articleView?id=ind.comms_t_the_industries_order_management_solution_229538.htm&release=264.0.0&type=5)**  
    The goal of Industries Order Management is to revolutionize the order management space by providing the first enterprise catalog-driven order management application that does the things described here.
- **[Definition of an Order in Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_definition_of_an_order_in_industries_order_management.htm&release=264.0.0&type=5)**  
    For Industries Order Management, an order is defined in terms of licensing purposes as any captured customer order that's expected to be decomposed and fulfilled using Industries Order Management. Orders that are split prior to submission to Order Management (for example, by ESM) are to be counted as individual orders, and are included in the total.
- **[Order Management Design and Implementation Best Practices](https://help.salesforce.com/s/articleView?id=ind.iom_order_management_design_and_implementation_best_practices.htm&release=264.0.0&type=5)**  
    When designing your Industries Order Management setup, or when troubleshooting a mature setup, consider the practices suggested on this page. These practices aren't strictly required, but are generally good ideas. If you already have a mature design that's working well, then you might not need these tips.
- **[Order Management Plus Only: Patch Releases](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_management_plus_patch_updates.htm&release=264.0.0&type=5)**  
    Periodically, we add patch releases for Order Management Plus.
- **[Order Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_229652.htm&release=264.0.0&type=5)**  
    The Industries Order Management decomposition process is responsible for enriching an order with the technical information required to fulfill the order during orchestration.
- **[Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_orchestration_231022.htm&release=264.0.0&type=5)**  
    After the decomposition function is complete, the process of communicating with external systems to fulfill an order can begin. Industries Order Management controls the interactions with these external systems through order orchestration.
- **[In-flight Amendments in Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_in_flight_amendments_in_order_management_233590.htm&release=264.0.0&type=5)**  
    Industries CPQ and Order Management allow a fulfillment operator to change a submitted order before it reaches the point of no return. These kinds of changes are called in-flight amendments.
- **[Creating an Orchestration Scenario](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_an_orchestration_scenario_235247.htm&release=264.0.0&type=5)**  
    When you create an orchestration scenario, you associate the previously created commercial offer or technical product with the orchestration plan using rules that are applied at runtime. For example, execute this orchestration plan if the product = X and the action on the product is Add.
- **[Integrating with Third Party Fulfillment Systems](https://help.salesforce.com/s/articleView?id=ind.comms_t_integrating_with_third_party_fulfillment_systems_235362.htm&release=264.0.0&type=5)**  
    When fulfilling orders, Industries Order Management often communicates with external (third-party) systems. The method for communicating with those systems is through an orchestration item called a **callout**.
- **[Customizing Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_customizing_order_management_237316.htm&release=264.0.0&type=5)**  
    The section is intended for customers and professional services developers who need to extend Industries Order Management product functionality.
- **[Preparing for Production](https://help.salesforce.com/s/articleView?id=ind.comms_t_preparing_for_production_237813.htm&release=264.0.0&type=5)**  
    This section describes technical inventory and its role in preparing Order Management for production.
- **[Fallout Handling](https://help.salesforce.com/s/articleView?id=ind.comms_t_fallout_handling_238286.htm&release=264.0.0&type=5)**  
    When configuring orchestration items, fulfillment designers have the opportunity to specify the queue that an error is sent to. This section provides details on the configuration of fallout handling.
- **[Manage Jeopardy (Service Level Agreements)](https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_jeopardyservice_level_agreements__238386.htm&release=264.0.0&type=5)**  
    Industries Order Management can inform you when an order is at risk of missing its assigned service level agreement (SLA). The jeopardy status appears on Order Items, Orchestration Items, Orders, Fulfillment Requests and Fulfillment Request Lines.
- **[Setup, Operations, and Integration for Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_setupoperationsand_integration_238840.htm&release=264.0.0&type=5)**  
    These topics give developers a diverse range of technical information, including the setup and configuration of development environments as well as creating integration logic to fulfillment systems. In order to create integration logic, a set of REST APIs is also available to support developers.
- **[OM Plus: Security and Encryption](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plussecurity_and_encryption_240859.htm&release=264.0.0&type=5)**  
    The topics in this section describe the security aspects of Order Management Plus.
- **[System Administration for Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_system_administration_241445.htm&release=264.0.0&type=5)**  
    The topics in this section describe the setup and operation of Industries Order Management, as well as integration with various environments. This section also covers security, with a focus on encryption and protecting personally-identifiable information.
- **[Troubleshooting Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_troubleshooting_industries_order_management_242806.htm&release=264.0.0&type=5)**  
    The topics in this section cover some common troubleshooting tips for Order Management and Order Management Plus.
- **[Industries Order Management General Post-Upgrade and Installation Tasks](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_general_post-upgrade_and_installation_tasks.htm&release=264.0.0&type=5)**  
    This section contains instructions on how to accomplish post-installation and post-upgrade steps. You can ignore this section if you haven't been directed here by a Post-Installation or Post-Upgrade guide.