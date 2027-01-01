---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0be3ed9bc2ed5e300fac89d8fff487739b72193f2cf64687740f1b134d15041
title: Migration Tools and Accelerators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf28bcb4d8161de6cbaa9032fef4c4ccbaef7947bfc4200e00e5fb6ac32b6e95
description: Several tools are available to accelerate the migration from Salesforce CPQ to Revenue Cloud. These tools help with assessment, data extraction, migration automation, and validation. Keep in mind that tools don't replace human design decisions, particularly for custom logic and integration remapping.
products:
  - Revenue Cloud
release: "264"
---
# Migration Tools and Accelerators

Several tools are available to accelerate the migration from Salesforce CPQ to Revenue Cloud. These tools help with assessment, data extraction, migration automation, and validation. Keep in mind that tools don't replace human design decisions, particularly for custom logic and integration remapping.

## Partner Migration Tools

These partners offer tools to support migration from Salesforce CPQ to Revenue Cloud. Salesforce has evaluated all of these tools.

- [Forsys](https://www.forsysinc.com/forsys-solutions/revramp)
- [IdeaHelix](https://ideahelix.com/revenue-cloud-migration/)
- [Prodly](https://www.prodly.co/solutions/agentforce-revenue-management?gad_source=1&gad_campaignid=23086323053&gbraid=0AAAAAqMwx7NLvjwTI78SV9UDWv6EWq4Ds&gclid=Cj0KCQjw3K7RBhDJARIsAKRtP5SlKfkjAV6yeqYwzH-LjP4HgRBI4pM5MUiHpRR5pp9ddm6-5CUCHCYaAhPNEALw_wcB)

Contact the partners directly for more information about these tools.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note We're also working with other system integrators to evaluate other tools. Before selecting a migration partner, evaluate multiple vendors, request references, and assess tool capabilities for your specific requirements.

## Migration Tool Capabilities

Migration tools can perform these tasks.

- Scan and document Salesforce CPQ org complexity, metadata, and data volumes.
- Automate extraction and migration of product catalog data, including products, bundles, attributes, and price books.
- Generate explainability reports for CPQ pricing rules, Quote Calculation Plug-ins (QCP) scripts, and custom logic.
- Run iterative migration in a sandbox with validation and reconciliation reporting.
- Assist with asset and subscription migration into the Customer Asset Lifecycle Management model.

## Migration Tool Limitations

Migration tools don't support these tasks.

- Automatically migrate custom Apex code or QCP plug-ins, which requires reimplementation in Revenue Cloud concepts. Tools provide explainability reports to support the redesign process.
- Migrate integrations. Enterprise Resource Planning (ERP) and billing integrations require a separate strategy.
- Migrate document templates or output documents.
- Migrate page layouts, permission sets, or custom fields without manual configuration.

## Iterative Migration Process

Use this iterative process for all migration work, regardless of tooling.

- Scan your Salesforce CPQ org and document complexity, data volumes, and custom logic inventory.
- Determine the data categories to migrate, whether partial or full, and the sequence of migration.
- Map Salesforce CPQ objects to Revenue Cloud objects and document the migration logic for each field.
- Run the migration against a full-copy sandbox by using a representative sample dataset first. Validate end-to-end results, including data integrity, business logic, and integration touchpoints, before scaling to the full dataset. Review results and identify failures.
- Fix failed records, adjust migration logic, and rerun the logic against the sample dataset. After the sample dataset migrates successfully with end-to-end validation, scale to progressively larger datasets, testing at each increment. Run reconciliation checks for record counts, financial totals, and relationship integrity at each stage.
- Repeat these steps until the migration meets the satisfaction criteria. Apply your DevOps strategy to push validated data to production.

#### See Also

- [Architecture Changes and Technical Considerations](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture.htm&release=264.0.0&type=5 "The migration from Salesforce CPQ to Revenue Cloud is an architectural shift. The migration team, including architects, functional leads, and business owners, should understand the data model changes and its impact on contracts, orders, assets, and integrations. Review these system architecture changes and technical considerations to plan your migration, avoid common issues, and ensure data integrity across all components.")