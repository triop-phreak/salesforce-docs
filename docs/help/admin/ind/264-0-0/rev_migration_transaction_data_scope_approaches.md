---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3514df4f34557151085ba82ac3d244b518bf1e552d23ad04403b2556a7372c6
title: Transactional Data Migration Scope and Approaches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_transaction_data_scope_approaches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_scope_approaches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b279144d06de3c132574f6e99f437bb454af31b9d5becb6e4afe8a3613fdb9
description: The data models between CPQ and Revenue Cloud differ significantly. Migrate object relationships, field mappings, and the business logic governing data validity in a structured manner.
products:
  - Revenue Cloud
release: "264"
---
# Transactional Data Migration Scope and Approaches

The data models between CPQ and Revenue Cloud differ significantly. Migrate object relationships, field mappings, and the business logic governing data validity in a structured manner.

- **[Determine Your Data Migration Scope](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_scope.htm&release=264.0.0&type=5)**  
    One of the most strategic decisions in data migration is determining scope. More data isn't always better.
- **[Compare Transactional Data Migration Approaches](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&release=264.0.0&type=5)**  
    Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.
- **[Architecture Changes and Technical Considerations](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture.htm&release=264.0.0&type=5)**  
    The migration from Salesforce CPQ to Revenue Cloud is an architectural shift. The migration team, including architects, functional leads, and business owners, should understand the data model changes and its impact on contracts, orders, assets, and integrations. Review these system architecture changes and technical considerations to plan your migration, avoid common issues, and ensure data integrity across all components.
- **[Automation Scope for Data Components](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_automation_scope.htm&release=264.0.0&type=5)**  
    Use this table to understand the level of automation for each data component during migration, and the data component that requires manual effort or expert review.