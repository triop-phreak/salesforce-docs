---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3d817dbe36f4d87ee8d82cbdbeb1c810030bd432f84d846bb269dfe40e13066
title: Reporting and Analytics After Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_post_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 073a7bb1e122d15f2d0b4d6de373be05a319d647d7510c993b811ac5c9d78379
description: CPQ and Revenue Cloud use different data models and different objects. Reports, dashboards, and analytics built on CPQ objects must be recreated by using Revenue Cloud's standard objects. Plan for this work early in your migration project to avoid surprises after go-live.
products:
  - Revenue Cloud
release: "264"
---
# Reporting and Analytics After Migration

CPQ and Revenue Cloud use different data models and different objects. Reports, dashboards, and analytics built on CPQ objects must be recreated by using Revenue Cloud's standard objects. Plan for this work early in your migration project to avoid surprises after go-live.

- **[Compare Prior Periods](https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics_previous_comparision.htm&release=264.0.0&type=5)**  
    Prior-period revenue comparisons are a key reporting requirement. During and after migration, reporting on these comparisons depends on your data migration approach.
- **[Reporting Strategy Recommendations](https://help.salesforce.com/s/articleView?id=ind.rev_migration_post_analytics_strategy.htm&release=264.0.0&type=5)**  
    Preserve reporting continuity during your CPQ-to-Revenue Cloud migration by covering baseline extraction, report prioritization, and unified executive reporting with Data 360 or Tableau.