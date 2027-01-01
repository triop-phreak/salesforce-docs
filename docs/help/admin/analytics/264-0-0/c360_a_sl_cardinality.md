---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14a846ce03bd286ac8300dd03c5c10fab10aa931b3882aa77b8aae04286428c0
title: Cardinality in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_cardinality.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_cardinality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 083d7dbd8f9c560a78630c49b68ca0ae9104c39796ce38e7571b3ce3df230436
description: Define how objects in your Semantic Layer relate to each other to ensure accurate results and faster queries. By setting cardinality, you tell Tableau Semantics how records from one object connect to records in another, helping the system optimize joins, reduce duplicate data, and improve the reliability of your metrics.
products:
  - Data 360
release: "264"
---
# Cardinality in Tableau Semantics

Define how objects in your Semantic Layer relate to each other to ensure accurate results and faster queries. By setting cardinality, you tell Tableau Semantics how records from one object connect to records in another, helping the system optimize joins, reduce duplicate data, and improve the reliability of your metrics.

When you explicitly define these relationships, Tableau Semantics understands the structure of your data and chooses the most efficient way to process it. For example, you might want to analyze customer subscriptions:

- If every customer has exactly one subscription, defining a one-to-one relationship ensures that each customer record matches a single subscription record.
- If a customer can have multiple orders, a one-to-many relationship ensures that Tableau aggregates the orders without duplicating customer totals.

Cardinality also improves transparency and trust in your data models. By clearly defining how objects are connected, you make it easier to trace data lineage, audit results, and prevent modeling issues. For example, when working with Campaign Performance and Social Engagement data, setting the relationship to many-to-one ensures that multiple engagement records are tied to a single campaign, avoiding inflated counts during reporting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Defining a one-to-one or many-to-one relationship disables the deduplication algorithm. Performance will improve, but if cardinality is set incorrectly it may cause row multiplication and lead to inaccurate results.

- **[Set Cardinality for Relationships](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_set_cardinality.htm&release=264.0.0&type=5)**  
    Set the correct cardinality type to define how two objects are related and ensure Tableau Semantics interprets joins accurately. This helps prevent unexpected duplicates or missing data and improves overall query performance.