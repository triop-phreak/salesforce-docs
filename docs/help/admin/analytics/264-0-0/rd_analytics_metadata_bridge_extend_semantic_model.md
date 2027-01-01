---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66037ce856b580b2accf1a7b527d773333451163a66987f3ad80f9ebee1a9aa2
title: Extend an Existing Semantic Model with the Reports Metadata Bridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_extend_semantic_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_extend_semantic_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c64bd577cd76a9e8930a2976a3d89f87fd8b0fe76a50c72f1e249f4278f41723
description: Use the Reports Metadata Bridge to add objects, fields, and calculated fields from your Lightning Experience reports to an existing semantic model in Tableau Next, without changing the base model.
products:
  - Cross Cloud
release: "264"
---
# Extend an Existing Semantic Model with the Reports Metadata Bridge

Use the Reports Metadata Bridge to add objects, fields, and calculated fields from your Lightning Experience reports to an existing semantic model in Tableau Next, without changing the base model.

The extend flow is a guided flow that analyzes your most-used reports, compares them against an existing semantic model, and adds only the new data to a semantic model in five steps:

1. Semantic model selection
2. Source report type selection
3. Data lake object (DLO) mapping for new source objects
4. Data model object (DMO) mapping for new source objects
5. Semantic model generation

The extend flow saves your progress, so you can stop and resume at any time.

At each step of the flow, you control the selection of reports and data objects, while the flow maps the data for you. The flow identifies data objects already covered by the selected semantic model and doesn't duplicate them.

After the bridge generates a semantic model, add field and object descriptions to improve AI readiness.

When you extend a semantic model:

- The bridge doesn't change the base semantic model. It adds everything to the extended semantic model.
- If an object is already in the base semantic model but the report types use fields that the base semantic model doesn't expose, the extended semantic model includes those extra fields. The base semantic model isn't modified.
- The extended semantic model depends on the base semantic model. If the base semantic model, or the app that installed it, is deleted, the extended semantic model stops working.
- The base model and the extracted objects must be in the same data space.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The bridge automatically resolves cycles in object relationships. You can't manually override cycle resolution. A cycle occurs when object relationships create a loop, such as Account → Contact → Opportunity → Account. Unresolved cycles make a semantic model unusable for queries.

## Prerequisites

The prerequisites for extending a semantic model are the same as for generating a new one. See [Reports Metadata Bridge Prerequisites](https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_prereqs.htm&release=264.0.0&type=5 "Using the Reports Metadata Bridge requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.").

## Limitations

The extend flow doesn't support these capabilities:

- Modifying objects, fields, or relationships in the base semantic model. The extend flow always leaves the base semantic model untouched and creates a separate extended semantic model.
- Extracting data from dashboard queries or widget-level metadata.
- Extracting object descriptions into the generated semantic model.
- Generating granular field or object descriptions.

## Use Tableau Semantic Models for Data Insights

After the bridge generates your semantic model, use your model to define, govern, and query all your business metrics. For more information on building and configuring semantic models in Tableau Next workspaces, see [Build a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&language=en_US).