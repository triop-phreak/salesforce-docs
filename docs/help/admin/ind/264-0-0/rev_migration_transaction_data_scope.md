---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8207f010b508c22784bdf34843f50e40755b506e6864aaf99b4cf5a93977658
title: Determine Your Data Migration Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_transaction_data_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d264f116f2ba3b6c045e5a3fe81c30664dfc35a2da064f401a25bdb9c4158d5
description: One of the most strategic decisions in data migration is determining scope. More data isn't always better.
products:
  - Revenue Cloud
release: "264"
---
# Determine Your Data Migration Scope

One of the most strategic decisions in data migration is determining scope. More data isn't always better.

This table outlines common data categories and the decisions most companies make when determining the data to migrate.

  
| Data Category | Migration Scope | Common Migration Decision |
| --- | --- | --- |
| Product catalog | All products, bundles, price books, and attributes. The foundation of everything else. | Always migrated. The question is the extent to which rationalization occurs. |
| Active subscriptions and assets | Subscriptions and assets that future renewals, amendments, and billing require for continuity. | Almost always migrated. Defines ongoing revenue management. |
| Closed won opportunities | Historical opportunities for revenue reporting continuity. | Migrated for reporting. |
| Expired or canceled subscriptions | Historical subscriptions that don't have any future business events. | Not migrated to Revenue Cloud to reduce volume. |
| In-flight quotes | Active quotes that sales reps are working on at go-live. | Strategic long-running deals are only migrated. Short-term quotes are recreated. |
| Closed lost or expired quotes | Historical quotes that have little operational value. | Typically not migrated. |
| Order history | Activated orders that have resulted in subscriptions or assets. | Assets are migrated. |