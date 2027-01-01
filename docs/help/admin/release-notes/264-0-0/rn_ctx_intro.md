---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b098407e7c313850dea0bdedce99dca6c99613768a18be1234539952f2205ab
title: Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ctx_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301cb61258837b01dcefddc9eb4e37a66a69fb7615b5327ab7c99b7ff9df7ca3
description: Track changes to your context definitions with Setup Audit Trail for create, update, and delete actions across context definitions, nodes, attributes, mappings, and filters. Context Service resolves parent-child relationships between data model objects (DMOs) in Data 360 and returns complete multilevel data hierarchies in a single hydration call. This includes zero-copy DMOs backed by external warehouses.
products:
  - Cross Cloud
release: "264"
---
# Context Service

Track changes to your context definitions with Setup Audit Trail for create, update, and delete actions across context definitions, nodes, attributes, mappings, and filters. Context Service resolves parent-child relationships between data model objects (DMOs) in Data 360 and returns complete multilevel data hierarchies in a single hydration call. This includes zero-copy DMOs backed by external warehouses.

- **[Track Changes to Context Definitions with Setup Audit Trail](https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_setup_audit_trail.htm&release=264.0.0&type=5)**  
    Gain visibility into how your context definitions are modified over time. Setup Audit Trail now captures create, update, and delete actions across context definitions and their related configurations, including context nodes, attributes, tags, mappings, and filters. Setup Audit Trail also captures create and delete actions of transforms in Context Service. Review audit logs to troubleshoot configuration issues and meet governance requirements with documented change history retained for 180 days.
- **[Hydrate Complete Data 360 Hierarchies in Context Service](https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_hydrate_data_cloud_hierarchies.htm&release=264.0.0&type=5)**  
    Context Service resolves parent-child relationships between data model objects (DMOs) in Data 360 and returns complete multilevel data hierarchies in a single hydration call. When you configure a DMO hierarchy, such as member demographics, health plan enrollment, or claims history, Context Service identifies the join fields from Data 360's relationship metadata. Previously, AI agents, recommendation engines, and automations that relied on context definitions received incomplete profiles because child DMO data was unavailable.