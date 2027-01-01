---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b52a037f9bfcb361a92b220eb62a1d617326df6cfeab56c4fb406119994a00f
title: Compare Transactional Data Migration Approaches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_transaction_data_approaches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_approaches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7771047b3450ae0a023918d6deb51b3c60f099e4f68b217c96c984f8fd864a40
description: Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.
products:
  - Revenue Cloud
release: "264"
---
# Compare Transactional Data Migration Approaches

Compare four ways to handle transactional data at go-live to weigh simplicity and speed against dual-system work, ongoing effort, and unified reporting.

## No Migration

Draw a clean line. All new business from the go-live date is processed in Revenue Management. Existing CPQ data stays in CPQ.

The execution is simpler, there's no migration risk, and an immediate go-live is possible. However, [sales reps must work in two systems for a certain period of time](https://help.salesforce.com/s/articleView?id=ind.rev_migration_operational_considerations_overlap_period.htm&release=264.0.0&type=5 "Regardless of whether you choose to use the same org or a new org, there will be a period during which CPQ and Revenue Cloud are both in active use. This is expected, but it requires deliberate planning."), the reporting is split, and renewals of CPQ-originated subscriptions require CPQ access.

This approach is best for companies with a small install base, short contract terms, or those companies that want a clean break.

## Partial Migration

Prioritize migration of records with upcoming renewals, amendments, or active billing. Sequence migration in descending order of renewal date.

The most relevant data is available from the beginning, the scope is easy to manage, and there's no additional sales effort required. However, it's an ongoing migration effort until the backlog is cleared. Future-phase design changes may affect migration scripts.

This approach is best for mid-market companies with a manageable install base and phased rollout alignment.

See Partial Migration in [Understand Migration Strategies](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_details.htm&release=264.0.0&type=5 "Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.").

## Full Migration

Migrate all legacy transactional data, including historical records, within the go-live window.

The complete data is available from the beginning, reporting is unified immediately, and there's no parallel system in operation. However, this approach is most complex and time-consuming, involves significant migration engineering effort, and edge cases in historical data should be anticipated and tested thoroughly.

This approach is best for companies with strong data governance, clean historical records, and a strict requirement for unified reporting from the beginning.

See Full Migration in [Understand Migration Strategies](https://help.salesforce.com/s/articleView?id=ind.rev_migration_strategies_details.htm&release=264.0.0&type=5 "Whether you're looking for a partial migration or a direct lift-and-shift, learn about the four strategies that show you the migration path from CPQ to Revenue Cloud. Each strategy reflects a different balance between speed, business disruption, and access to Revenue Cloud capabilities. Choosing the right strategy early shapes the scope of your catalog design, pricing logic, and data migration effort.").