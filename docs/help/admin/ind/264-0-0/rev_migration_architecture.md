---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44f03d02f98480876f3e9972116a6a5b63235fadfe87ed15c20d763414ec6a9b
title: Architecture Changes and Technical Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_architecture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1de7a44403e8b4ce26f8e447035b0394c3a09eee8102752225001e3caf5d9787
description: The migration from Salesforce CPQ to Revenue Cloud is an architectural shift. The migration team, including architects, functional leads, and business owners, should understand the data model changes and its impact on contracts, orders, assets, and integrations. Review these system architecture changes and technical considerations to plan your migration, avoid common issues, and ensure data integrity across all components.
products:
  - Revenue Cloud
release: "264"
---
# Architecture Changes and Technical Considerations

The migration from Salesforce CPQ to Revenue Cloud is an architectural shift. The migration team, including architects, functional leads, and business owners, should understand the data model changes and its impact on contracts, orders, assets, and integrations. Review these system architecture changes and technical considerations to plan your migration, avoid common issues, and ensure data integrity across all components.

- **[Data Model Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_data_model.htm&release=264.0.0&type=5)**  
    Salesforce CPQ uses custom objects whereas Revenue Cloud uses standard objects. This shift has several implications.
- **[Product Catalog Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pcm.htm&release=264.0.0&type=5)**  
    One of the key architectural decisions in the migration is the approach to the product catalog.
- **[Pricing Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pricing.htm&release=264.0.0&type=5)**  
    Pricing is one of the most architecturally significant differences between Salesforce CPQ and Revenue Cloud. If not explored early, it's one of the areas where complexity can emerge later. We recommend that the migration team develop a clear understanding of the pricing model changes, and its impact on configuration and migration before design decisions are finalized.
- **[Order Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_orders.htm&release=264.0.0&type=5)**  
    A key question that many customers consider is whether to rearchitect the modeling of orders in Revenue Cloud to better use new capabilities.
- **[Contracts Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_contracts.htm&release=264.0.0&type=5)**  
    A key question that many customers explore is whether to rearchitect the modeling of contracts in Revenue Cloud to better use new capabilities.
- **[Dynamic Revenue Orchestrator as the Integration Orchestration Layer](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_integrations.htm&release=264.0.0&type=5)**  
    CPQ integrations are typically point-to-point, with direct connections from CPQ to an Enterprise Resource Planning (ERP) system, a billing system, or a provisioning platform. Each connection is independently maintained, monitored, and subject to breaking when there are changes. As part of the Revenue Cloud migration, treat the integration landscape as a dedicated workstream. Take the opportunity to rethink the architecture rather than just remap the connections.
- **[Billing Architecture Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_billing.htm&release=264.0.0&type=5)**  
    During migration, assess whether Billing in Revenue Cloud can replace a separate billing system or manual invoicing. Generate invoices for orders based on configuration in Revenue Cloud, rather than custom integrations to an external billing platform.
- **[Key Business Process Changes](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_key_changes.htm&release=264.0.0&type=5)**  
    Based on pilot learnings and partner implementations, these themes represent the most common process changes that companies make during a Revenue Cloud migration.