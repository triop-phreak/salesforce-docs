---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403f3153f08d483ca7761c08d20b0c9456bf355eb6fcf54a3c803a91d0c020f5
title: Core Components in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_core_components_in_enterprise_sales_management_64285.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_core_components_in_enterprise_sales_management_64285.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c84bf37f1dfe62b8a890dea460e1a90d79ac16319f13ce4287014aed7cd90ff
description: Enterprise Sales Management provides a library of reusable core components that are used as the building blocks for this implementation. Core components handle specific functions used across the various flows built in the solution. You can leverage these core components when you build customized solutions in your projects.
products:
  - Communications
release: "264"
---
# Core Components in Enterprise Sales Management (Managed Package)

Enterprise Sales Management provides a library of reusable core components that are used as the building blocks for this implementation. Core components handle specific functions used across the various flows built in the solution. You can leverage these core components when you build customized solutions in your projects.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Enterprise Sales Management is built on top of the latest ​Salesforce Industries Communications, Media, and Energy (CME) release, including:

- Cards, Lightning Web Components, the Newport Design System (NDS), Templates, and Omniscripts for extending the UI and guided flows
- APIs and Integration Procedures for retrieving and processing data
- CME Communications data model, which includes extensions for Enterprise Sales Management
- Enterprise Product Catalog for commercial and technical catalog modeling
- Configure, Price, Quote for cart operations, validation, pricing, order creation, and configuration
- Contract Lifecycle Management for contract-based negotiation, ordering, and updates
- Industries Order Management for order decomposition and orchestration

- **[APIs for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_apis_for_enterprise_sales_management_64311.htm&release=264.0.0&type=5)**  
    You can use the Enterprise Sales Management APIs to create and manage enterprise quotes by calling corresponding Integration Procedures.
- **[Integration Procedures for Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_t_integration_procedures_for_enterprise_salesmanagement_65388.htm&release=264.0.0&type=5)**  
    Every Enterprise Sales Management org includes a number of Integration Procedures that are used by Enterprise Sales Management.
- **[Lightning Web Components for Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_t_lightning_web_components_for_enterprise_salesmanagement_65423.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management Lightning web components (LWCs) supplement Vlocity Lightning Web Components by incorporating calls to the Enterprise Sales Management SDK, which makes calls to Enterprise Sales Management APIs, Cart-Based APIs, Digital Commerce cacheable APIs, and Integration Procedures.
- **[Flexcards for Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_flexcards_for_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Use these Flexcards to define custom components that contain a combination of fields, buttons, and other components.
- **[Decision Table for Quote Member Binding in Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_decision_table_for_quote_member_binding_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Use the decision table to map product attributes to quote member fields for locations and subscribers. The lookup API fetches mappings based on the product code, which are then used to update attribute values corresponding to the quote member fields.
- **[Omniscripts for Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_t_omniscripts_for_enterprise_sales_management_65607.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management uses Omniscripts to implement key business processes, such as to create a quote or generate a proposal document.
- **[SDK for Enterprise Sales Management (Managed Services)](https://help.salesforce.com/s/articleView?id=ind.comms_t_sdk_for_enterprise_sales_management_65685.htm&release=264.0.0&type=5)**  
    The Enterprise Sales Management Software Development Toolkit (SDK) is a JavaScript library that abstracts and simplifies the use of Enterprise Sales Management, Cart-Based, and Digital Commerce APIs.