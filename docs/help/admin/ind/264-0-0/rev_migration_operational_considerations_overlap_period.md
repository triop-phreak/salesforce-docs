---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16e4e9431f86b8ec155eb8e65b3fdfae8aea459e10cb62775c39c54a3666e8b1
title: Managing Coexistence During the Transition Period
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_operational_considerations_overlap_period.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_overlap_period.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0131cc079b79babf8350f60303a7465dacbd0d5faa036a3e8d5c9a5d7f40feee
description: Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning.
products:
  - Revenue Cloud
release: "264"
---
# Managing Coexistence During the Transition Period

Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning.

- Clearly define which system owns which processes at each phase of the migration. Ambiguity about where to create a quote or process a renewal is a common source of confusion during the transition period.
- Reporting will be split across both orgs during the transition. Account for this in executive dashboards and communicate the impact clearly to finance and operations stakeholders.
- Before go-live, inform sales and support teams about the system that they need to use for each transaction type. Provide clear escalation paths for situations when they are unsure.

## New Org Deployments

For new org deployments, determine how Account and Contact records will stay synchronized between the two orgs during the transition period if both systems are actively used by sales teams.

## Same Org Deployments

For same org deployments, shared standard objects such as Product2, PricebookEntry, and Account are used by both CPQ and Revenue Cloud. Agree on a governance model for how these objects are managed and by whom during the transition. During the coexistence period, agree on a clear governance model that addresses these points.

- Creation of new products, whether through the CPQ workflow, the Revenue Cloud workflow, both the workflows for a certain duration, or a controlled admin process. To understand the differences in product creation between Salesforce CPQ and Revenue Cloud, see [Migrate Products and Product Attributes to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_product_and_attributes_migration.htm&release=264.0.0&type=5 "When migrating from Salesforce CPQ to Revenue Cloud, understanding the way product structures and attributes are defined is critical for a successful transition. Product Catalog Management in Revenue Cloud enables you to consolidate your catalog while simplifying maintenance through an attribute-driven data model.").
- Management of pricebook entries when both CPQ quotes and Revenue Cloud quotes reference the same price book.
- Whether to use a naming convention or a custom field flag to identify records that are ready for Revenue Cloud or CPQ-only. This approach simplifies data validation and reduces the risk of records being used in the wrong context.

#### See Also

- [Revenue Management Deployment](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/deployment_overview.htm)