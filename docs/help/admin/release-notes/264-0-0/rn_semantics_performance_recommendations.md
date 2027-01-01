---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e111bcf985a1c9d1ae28aa4418c7fc6c159888fc5a1f80c1ac36301cbbdab119
title: Speed up Semantic Model Queries with Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_performance_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_performance_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0be831f3783391d5f22a4cc5b507768e2333011d679bb9c9ac4f49dd775cefba
description: Find and fix the modeling choices that slow your queries and raise compute costs, such as inefficient join settings or a mix of live and local data sources. Scan a semantic model from the Optimize Model panel, review each recommendation, and apply the changes you want without leaving the model.
products:
  - Cross Cloud
release: "264"
---
# Speed up Semantic Model Queries with Recommendations

Find and fix the modeling choices that slow your queries and raise compute costs, such as inefficient join settings or a mix of live and local data sources. Scan a semantic model from the Optimize Model panel, review each recommendation, and apply the changes you want without leaving the model.

**Where:** This change applies to Data 360 in Enterprise and Unlimited editions where Tableau Semantics is enabled.

**How:** From the **Semantic Layer** tab, open a semantic model, and click **Optimize Model**. The scan returns a Model Health rating and, on the Performance tab, a card for each recommendation type that summarizes what the scan found. To see the affected relationships, click **Review**, and then apply or dismiss each recommendation. These recommendation types are available.

- **Cardinality**: Set a relationship's cardinality to **One-to-One** or **Many-to-One** so that the query engine can skip deduplication logic. This setting speeds up queries by up to 50%.
- **Match case insensitivity**: Turn off case-sensitive comparison on joins where the column data has no case variations.

![Performance cards after a model scan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_semantics_perf_recomm_tabs.png)

#### See Also

- [_Salesforce Help_: Performance Recommendations for Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_performance_recommendations_overview&language=en_US)