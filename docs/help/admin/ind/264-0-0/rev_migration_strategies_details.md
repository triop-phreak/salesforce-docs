---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f0d1daf8d84a6e948cfa5840671068de9ceda171531199264f45eda6503d6c2
title: Understand Migration Strategies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_strategies_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e032fa6cccd9735a24cec5674fa2e8c5b2597d0a43f8f5ebc37448e0972ef6
description: Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.
products:
  - Revenue Cloud
release: "264"
---
# Understand Migration Strategies

Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.

## Partial Migration

Migrate your CPQ configuration with targeted rationalization of the product catalog and selective redesign of pricing logic. This approach is best suited for mid-market companies, CPQ orgs with moderate catalog complexity, and companies that want Revenue Cloud benefits without a full redesign.

This approach includes these key migration tasks.

- Partial rationalization of the product catalog, with a clear distinction drawn between commercial and technical products.
- Reimplementation of high-value product lines with attributes and product selling models.
- Migration of legacy product lines without changes and rationalization in subsequent phases.

This approach improves usability and provides access to key Revenue Cloud capabilities with a more manageable risk than a full rationalization. However, it requires reconciliation between migrated and rationalized data.

## Full Rationalization

Redesign the product catalog by using the attribute-based model of Revenue Cloud. For transactional data, use the Customer Asset Lifecycle Management (CALM) model. This approach is recommended for companies that want the full value of Revenue Cloud. It’s best suited for complex CPQ orgs, companies with large or inconsistent catalogs, and companies with a long-term roadmap that includes Dynamic Revenue Orchestrator (DRO), Agentforce, and Omni-Channel.

This approach includes these key migration tasks.

- Replacement of products (SKUs) with attribute-based products.
- Redesign of the product catalog from commercial and technical perspectives by using decomposition rules to map between commercial and technical products.
- Redesign of pricing by using pricing procedures rather than migrating each rule.
- Migration of subscriptions into the CALM model.

This approach provides substantially improved usability and full access to DRO, Agentforce, and Omni-Channel APIs. However, it requires the most upfront design investment and has a broader impact on current business processes.

## Reimagine or Greenfield

Build out Revenue Cloud independently, treating CPQ data as a historical reference rather than a migration source. Revenue Cloud is configured to meet your future-state business design. This approach works best for companies that are changing their business model, adding new business units, or working with a CPQ configuration that's too complex to migrate efficiently.

This approach involves these key characteristics.

- Redesign of business processes before any configuration begins.
- There’s no migration of CPQ data.
- Historical data remains accessible in Salesforce CPQ during a wind-down period.

This approach provides maximum design freedom and a clean architectural foundation. However, it requires significant reimplementation effort, user retraining, and parallel system management during the transition.

## Full Migration or Lift and Shift

Migrate your existing CPQ configuration and data into Revenue Cloud with minimal redesign. The goal is to have functional parity with CPQ as quickly as possible. This approach is best suited for simple CPQ orgs, short-term deadlines, and low appetite for process change.

This approach includes these key migration tasks.

- Migration of the product catalog without changes and without [rationalization](https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pcm.htm&release=264.0.0&type=5 "One of the key architectural decisions in the migration is the approach to the product catalog.").
- Recreation of pricing rules to be as close as possible in Revenue Cloud constructs.
- Full migration of assets and subscriptions.

This approach offers the fastest path to Revenue Cloud adoption with minimal business disruption. However, it unlocks only some Revenue Cloud capabilities and can introduce technical debt. Usability challenges may also persist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Although this option is technically viable, we strongly recommend redesigning your processes to take full advantage of Revenue Cloud features.

## Migration Strategy Comparison

The key differences between these migration strategies are the scope of change and the capabilities that they enable. Use this table to understand the differences in outcomes across strategies.

    
| Dimension | Partial Migration | Full Rationalization | Reimagine | Full Migration |
| --- | --- | --- | --- | --- |
| Product Catalog | Selective rationalization with high-value lines moving to an attribute-based model | Redesign of full attribute-based catalog by using commercial and technical product separation | Building of catalog independently in Revenue Cloud | Migration of SKU-based catalog without changes |
| Pricing | Redesign of key pricing logic with partial replication of legacy rules | Redesign of pricing | Redesign of pricing | Replication of CPQ rules in Revenue Cloud constructs |
| Assets | Partial retrofit to the CALM model | Full migration to CALM | Building in CALM from the beginning | Migration to CALM without changes |
| CPQ data migration | ![Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Yes. Migration of catalog and priority transactional data | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_checkmark.png) Yes | ![No](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_crossmark.png) No. CPQ data retained only for reference | ![Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Yes. Full migration of catalog and transactional data. |
| Agentforce | Available with improved catalog and pricing foundation | Fully used with a clean data model enabling richer agent actions | Fully used from the beginning | Available with limitations from catalog. Pricing complexity carried over from CPQ. |
| DRO and Contract Lifecycle Management (CLM) | ![Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Partially available for rationalized product lines | ![Yes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_checkmark.png) Fully available with a clean catalog and asset model enabling end-to-end DRO and CLM | ![Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Fully available and designed to use DRO and CLM | ![Disclaimer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/icon_exclamation.png) Limited by order model and catalog structure |
| Recommended For | Companies wanting meaningful Revenue Cloud capabilities without a full redesign | Companies with a long-term roadmap wanting all the Revenue Cloud capabilities | Companies making a simultaneous business model change or starting fresh | Companies prioritizing speed and continuity |

After you've learned about the various migration strategies, [identify the right strategy for your company](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_decision.htm&release=264.0.0&type=5 "Use these pointers to identify the right strategy for your company. The goal is to select the strategy that reflects the current state and readiness for change of your company.").