---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c205c339e34aa4df6ffea89f0275b521a6effc5dde8482ccc3bb09ebbf34a6
title: Dynamic Revenue Orchestrator Advanced Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_advanced_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_advanced_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6daca709b9cf7f27794f980721557a563c6a8f58cb68b243743977eee75be1c
description: Dynamic Revenue Orchestrator provides advanced setup options to customize and extend its core functionalities that is crucial for leveraging the product's full power and tailoring it to specific business needs.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Revenue Orchestrator Advanced Setup

Dynamic Revenue Orchestrator provides advanced setup options to customize and extend its core functionalities that is crucial for leveraging the product's full power and tailoring it to specific business needs.

- **[Create Queues for Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_create_queues.htm&release=264.0.0&type=5)**  
    Create Salesforce queues to contain fatally failed steps: For example, you can create a queue for each group in your organization that handles fallout. These queues must include Fulfillment Step as a supported object.
- **[Turn On Future Dated Steps](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_future_dated_steps.htm&release=264.0.0&type=5)**  
    Turn on Future Dated Steps feature to configure steps to execute at a future date and  time.
- **[Turn On In-Flight Amendments](https://help.salesforce.com/s/articleView?id=ind.dro_enable_in_flight_amendments.htm&release=264.0.0&type=5)**  
    Enable your order reps to change fulfillment requests that are in progress. By enabling In-Flight Amendments, users can modify the order or specific line items, or even cancel the entire order or parts of it.
- **[Create Custom Context Definitions for Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_steps_to_create_a_custom_context_definition.htm&release=264.0.0&type=5)**  
    During the fulfillment of orders, Dynamic Revenue Orchestrator (DRO) sometimes uses the permissions associated with context definitions. Add a custom context definition by extending the Sales Transaction Context Definition.
- **[Dynamic Revenue Orchestrator for Business Processes](https://help.salesforce.com/s/articleView?id=ind.dro_orchestrate_a_business_process.htm&release=264.0.0&type=5)**  
    Use Dynamic Revenue Orchestrator (DRO) to design and orchestrate any object regardless of whether is is based on a sales transaction. Review the differences between sales transaction-based and non-sales transaction-based business process orchestration setup.
- **[Create Custom Fulfillment Scope Configuration](https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_scope_config.htm&release=264.0.0&type=5)**  
    Custom scopes use a configurable field in the line item or product object as the scope identifier. This identifier defines how fulfillment line items and steps are instantiated. During decomposition and orchestration, custom scopes group fulfillment order line items and steps according to the scope identifier.
- **[Turn On Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_enable.htm&release=264.0.0&type=5)**  
    Dynamic Revenue Orchestrator (DRO) supports both time-agnostic and time-aware data. During decomposition and assetization, time-awareness evaluates timelines to identify changes in fulfillment asset quantities and attributes over time.
- **[Configure Deep Cloning for Fulfillment Workspaces](https://help.salesforce.com/s/articleView?id=ind.dro_configure_fulfillment_workspace_deep_cloning.htm&release=264.0.0&type=5)**  
    Deep cloning uses the preconfigured context definition FulfillmentWorkspaceDeepCloneContext by default. Configure deep clone settings to include supported custom fields or objects, or to transform field values during cloning.
- **[Install the High Tech Order Orchestration Template](https://help.salesforce.com/s/articleView?id=ind.dro_install_hi_tech_order_orchestration_template.htm&release=264.0.0&type=5)**  
    Install the preconfigured High Tech Order Orchestration Template from Salesforce Go. Use its products, fulfillment steps, dependencies, and automations as a starting point for common high tech order scenarios.

#### See Also

- [Dynamic Revenue Orchestrator Basic Setup](https://help.salesforce.com/s/articleView?id=ind.dro_basic_set_up.htm&release=264.0.0&type=5 "Dynamic Revenue Orchestrator (DRO) helps seamlessly design and manage the order fulfillment process. It allows you to break down orders into actionable components and track and act on the fulfillment of these components. The basic setup steps help to get started with using DRO.")