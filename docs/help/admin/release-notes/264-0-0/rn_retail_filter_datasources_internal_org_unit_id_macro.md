---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cf223381c684591a793aa0838453907bf1fbb0d75fceb851050ca59ce2c4784
title: "Filter Datasources by User Organization ID Using the #InternalOrgUnitId# Macro"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_retail_filter_datasources_internal_org_unit_id_macro.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_filter_datasources_internal_org_unit_id_macro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aecb1bffb22bbb80f28a16404c22b591b5497b708171f4f42efb08bf9d60613
description: "Update your data source configurations to filter records against ID-based InternalOrganizationUnitId fields by using the #InternalOrgUnitId# macro. This macro directly replaces legacy name-based #SalesOrg# references, coexists during migration, and works across all datasource contexts, such as DerivedAttribute, ComplexJoin, QueryCondition, and External, by resolving from the active user's context."
products:
  - Cross Cloud
release: "264"
---
# Filter Datasources by User Organization ID Using the #InternalOrgUnitId# Macro

Update your data source configurations to filter records against ID-based `InternalOrganizationUnitId` fields by using the `#InternalOrgUnitId#` macro. This macro directly replaces legacy name-based `#SalesOrg#` references, coexists during migration, and works across all datasource contexts, such as `DerivedAttribute`, `ComplexJoin`, `QueryCondition`, and `External`, by resolving from the active user's context.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Agentforce 1 editions with Consumer Goods Cloud (on-platform) enabled.

**How:** In your data source definitions, replace legacy `#SalesOrg#` references with `#InternalOrgUnitId#` where filtering on organizational unit IDs is required, such as in a `QueryCondition` that compares against `InternalOrganizationUnitId`.