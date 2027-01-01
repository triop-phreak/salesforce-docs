---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43e33049a3d0d5a5688165e3421950847e93b2f295b8e571d57407cc26cd7da0
title: Create Semantic Models with the Reports Metadata Bridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b13dd7ed1768cf085bac2ba63ad267ef56908bf986c652f740a8d2969fe7031b
description: Use the Reports Metadata Bridge to create a semantic layer from your Lightning Experience report types for use in Tableau Next workspaces.
products:
  - Cross Cloud
release: "264"
---
# Create Semantic Models with the Reports Metadata Bridge

Use the Reports Metadata Bridge to create a semantic layer from your Lightning Experience report types for use in Tableau Next workspaces.

The Reports Metadata Bridge is a guided flow that analyzes your most-used reports, creates the relevant objects in Data 360, and generates a valid semantic model in four steps:

1. Selection of source reports
2. Data lake object (DLO) creation
3. Data model object (DMO) mapping
4. Semantic model generation

The flow saves your progress, so you can stop and resume at any time.

At each step of the flow, you control the selection of reports and data objects, while the flow maps the data for you. The flow identifies data objects already mapped in Data 360 and doesn't duplicate them.

You can run the bridge as many times as needed. Each generation flow creates a unique semantic model.

With the generated semantic model, you can create metrics and visualizations and work with Tableau Agent in Tableau Next.

After the bridge generates a semantic model, add field and object descriptions to improve AI readiness.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The bridge automatically resolves cycles in object relationships, you can't manually override cycle resolution. A cycle occurs when object relationships create a loop, such as Account → Contact → Opportunity → Account. Unresolved cycles make a semantic model unusable for queries.

## Limitations

The Reports Metadata Bridge doesn't support these capabilities:

- Extracting data from dashboard queries or widget-level metadata.
- Extracting object descriptions into the generated semantic model.
- Generating granular field or object descriptions.
- Using formulas for:
    - Aggregation
    - Filters
    - Multi-values
    - Window functions like `lead()` and `lag()`
- Creation of Tableau Next metrics, dashboards, and visualizations. Create your insights manually from the generated semantic model.

## Use Tableau Semantic Models for Data Insights

After the bridge generates your semantic model, use your model to define, govern, and query all your business metrics. For more information on building and configuring semantic models in Tableau Next workspaces, see [Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&language=en_US).

Use your semantic model to create Tableau Next insights, like metrics, visualizations, and dashboards. For more information, see [About Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&language=en_US) and [Creating Visualizations and Dashboards in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create.htm&language=en_US).