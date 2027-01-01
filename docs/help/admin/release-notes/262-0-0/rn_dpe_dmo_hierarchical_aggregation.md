---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26e5c150538d38721aafc413835c5680928da65772bd612829377000fdbb16b1
title: Aggregate Data Efficiently Across Related Records with Hierarchical Aggregation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dpe_dmo_hierarchical_aggregation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_dmo_hierarchical_aggregation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb4b12f638091811130f841401d74451d06ab82d6190fccdc4e62ce9f629e24c
description: Roll up values across multi-level parent-child hierarchies, such as from child accounts to a parent account, for definitions with CRM Analytics runtime. Aggregate data, such as total assets or revenue, from child records at any level of a hierarchy to the parent record.
products:
  - Cross Cloud
release: "262"
---
# Aggregate Data Efficiently Across Related Records with Hierarchical Aggregation

Roll up values across multi-level parent-child hierarchies, such as from child accounts to a parent account, for definitions with CRM Analytics runtime. Aggregate data, such as total assets or revenue, from child records at any level of a hierarchy to the parent record.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

**How:** In the Data Processing Engine builder, add a Hierarchy node to a definition. Turn on Hierarchical Aggregation, select hierarchy relationship fields, and specify the aggregation fields and functions, such as sum or count.

![Hierarchy configuration for hierarchical aggregation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_data_processing_engine_hierarchical_aggregation.png)