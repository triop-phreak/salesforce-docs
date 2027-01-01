---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ff26cf476730c298211cfd4a05abf8203a039487cf36a0a1e42338b55e87472
title: Hydrate Complete Data 360 Hierarchies in Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ctx_hydrate_data_cloud_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_hydrate_data_cloud_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15364c7e4c79166c96cbacf77e1aa4139378439c33c244de99079410712ba45f
description: Context Service resolves parent-child relationships between data model objects (DMOs) in Data 360 and returns complete multilevel data hierarchies in a single hydration call. When you configure a DMO hierarchy, such as member demographics, health plan enrollment, or claims history, Context Service identifies the join fields from Data 360's relationship metadata. Previously, AI agents, recommendation engines, and automations that relied on context definitions received incomplete profiles because child DMO data was unavailable.
products:
  - Cross Cloud
release: "264"
---
# Hydrate Complete Data 360 Hierarchies in Context Service

Context Service resolves parent-child relationships between data model objects (DMOs) in Data 360 and returns complete multilevel data hierarchies in a single hydration call. When you configure a DMO hierarchy, such as member demographics, health plan enrollment, or claims history, Context Service identifies the join fields from Data 360's relationship metadata. Previously, AI agents, recommendation engines, and automations that relied on context definitions received incomplete profiles because child DMO data was unavailable.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Context Service and Data 360 are enabled.

**Why:** Health Cloud, Manufacturing, and Financial Services customers store hierarchical business data across multiple DMOs in Data 360. With related DMO hydration, you get:

- Complete multilevel profiles for AI-powered workflows, enabling accurate member assessments, care plan personalization, and connected-asset event processing without hallucination from missing data
- Transparent support for zero-copy DMOs, so data in external warehouses such as Google BigQuery, Databricks, or Snowflake hydrates without additional configuration
- Support for the existing Context Node hierarchy model

#### See Also

- [_Salesforce Help_: Data Model Object Relationships](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_object_relationships.htm&language=en_US)
- [_Salesforce Help_: Zero Copy Data Federation Supportability](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation_supportability.htm&language=en_US)