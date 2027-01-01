---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a12bbbebf50daa74c4dff5bd9a0429cd469e7dde8ea2b3b20d76bda3250a1eff
title: Sync Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_retail_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48de4102b401368c7276507fdc4a11803b564aa7e8be50bbcc93b3e5260affe4
description: "Use two new macros to scope and filter mobile data with the ID-based Internal Organization Unit model, now that merchandiser scope is available independently on the Salesforce Platform: $UserDefaultIOU.<field> for sync queries (including Named Queries, Named Fetch Trees, and Tracked Objects) and #InternalOrgUnitId# for datasource configurations. These macros function alongside existing macros, such as $User.<field> and #SalesOrg#, to give you flexible data filtering options for platform deployments without affecting your current configurations."
products:
  - Cross Cloud
release: "264"
---
# Sync Management

Use two new macros to scope and filter mobile data with the ID-based Internal Organization Unit model, now that merchandiser scope is available independently on the Salesforce Platform: `$UserDefaultIOU.<field>` for sync queries (including Named Queries, Named Fetch Trees, and Tracked Objects) and `#InternalOrgUnitId#` for datasource configurations. These macros function alongside existing macros, such as `$User.<field>` and `#SalesOrg#`, to give you flexible data filtering options for platform deployments without affecting your current configurations.

- **[Scope Data by User Organization Unit Fields Using the $UserDefaultIOU.<field> Macro](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_ascope_data_user_default_iou_macro.htm&release=264.0.0&type=5)**  
    Use the `$UserDefaultIOU.<field>` macro in sync queries to dynamically resolve values such as `$UserDefaultIOU.Id`, `$UserDefaultIOU.OrganizationName`, or any other field. This macro scopes data to each user's default Internal Organization Unit (IOU) automatically, without hardcoding values, maintaining individual user configurations, or relying on legacy `$User` fields that don't support platform data model orgs.
- **[Filter Datasources by User Organization ID Using the #InternalOrgUnitId# Macro](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_filter_datasources_internal_org_unit_id_macro.htm&release=264.0.0&type=5)**  
    Update your data source configurations to filter records against ID-based `InternalOrganizationUnitId` fields by using the `#InternalOrgUnitId#` macro. This macro directly replaces legacy name-based `#SalesOrg#` references, coexists during migration, and works across all datasource contexts, such as `DerivedAttribute`, `ComplexJoin`, `QueryCondition`, and `External`, by resolving from the active user's context.