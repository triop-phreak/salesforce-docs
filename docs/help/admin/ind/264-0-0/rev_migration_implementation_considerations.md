---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37a4ba62fcbcf7c9965c4019d97def8f7ec9b7b194901ffb9302956f99e4277f
title: Migration Implementation Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_implementation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_implementation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00da4d6742f67a02bf339fc653473686fbe779b32b4abbb6a8395bf062a0189d
description: Follow these deployment standards when migrating large volumes of historical records to ensure system stability and data accuracy.
products:
  - Revenue Cloud
release: "264"
---
# Migration Implementation Considerations

Follow these deployment standards when migrating large volumes of historical records to ensure system stability and data accuracy.

## Pre-Migration

- Test the migration logic with a small, representative data set before a full migration.
- Proceed with bulk data loading data only after you verify that the generated assets and billing schedules work as expected. Make sure that you also validate positive amendments, negative amendments, the cancellations of assets, and the invoice behavior.

## Object Import Order

Import object records based on how objects are referenced by other objects. Migrate the records of parent objects before you migrate the records of their child or related objects.

## Data Orchestration

- While there’s no limit on the number of historical orders that you can migrate, sequential activation requires careful orchestration during large-scale deployments to avoid processing issues.
- Switch off your org’s triggers to ensure that the records are migrated efficiently.

## Data Volume and Performance for Large Datasets

Migration tools can handle large-scale deployments. Performance varies based on data quality and transformation complexity. For large datasets, follow these guidelines.

- For objects that have a large volume, divide the data into batches and then migrate each batch. See [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.236.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm).
- Defer sharing calculations for high data volume objects until data import is complete. See [Defer Sharing Calculations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_defer_sharing_calculations.htm&language=en_US).
- Use chunked batch processing to avoid loading millions of records in a single transaction.
- For Data Manipulation Language operations, set allOrNone to false to allow partial batch success and reduce transaction failure risk.
- Expect and plan for record-level failures. Not all records migrate successfully the first time. Build retry logic into your implementation to handle failed records.