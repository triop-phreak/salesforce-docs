---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 542b16c32c3c6da40cd99cdec7b913e7498f54306cf98902588ebac20559eca9
title: Extend an Existing Semantic Model with the CRM Analytics Metadata Bridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_extend_semantic_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_semantic_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc1eb6cd49c39ac112eb0d22c0f955d495aab2a26deb2331207849ab69253b34
description: Use the CRM Analytics Metadata Bridge to add objects, fields, and calculated fields extracted from CRM Analytics assets to any existing semantic model in Tableau Next, without changing the base model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Extend an Existing Semantic Model with the CRM Analytics Metadata Bridge

Use the CRM Analytics Metadata Bridge to add objects, fields, and calculated fields extracted from CRM Analytics assets to any existing semantic model in Tableau Next, without changing the base model.

The extend flow is a guided flow that analyzes your most-used dashboards, compares them against an existing semantic model, and adds only the new data to a semantic model in six steps:

1. Semantic model selection
2. Usage analysis
3. Recipe and dataflow review
4. Data lake object (DLO) creation for new source objects
5. Data model object (DMO) mapping for new source objects
6. Semantic model generation

The extend flow saves your progress, so you can stop and resume at any time.

At each step of the flow, you control the selection of recipes, dataflows, and data objects, while the flow maps the data for you. The flow identifies data objects covered by the selected semantic model and doesn't duplicate them.

When you extend a semantic model:

- If an object exists in the base semantic model, but the CRM Analytics assets use fields that aren’t exposed by the base semantic model, the extended semantic model includes those additional fields without modifying the base semantic model.
- The extended semantic model depends on the base semantic model. If the base semantic model, or the app that installed it, is deleted, the extended semantic model stops working.
- The base model and the extracted objects must be in the same data space.
- Calculated fields generated in the extended semantic model can reference fields from the base semantic model objects. This includes:
    - Calculated fields that reference base semantic model fields.
    - Calculated fields used in a relationship condition, such as a join.
    - Nested calculated fields.
- If a calculated field references an unmapped field in either the base or extended semantic model, the bridge omits it, reports it as failed, and doesn’t create a broken calculated field.
- If two calculated field definitions exist, the bridge uses the definition without a filter.

After the bridge generates a semantic model, add field and object descriptions to improve AI readiness.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The bridge automatically resolves cycles in object relationships. You can't manually override cycle resolution. A cycle occurs when object relationships create a loop, such as Account → Contact → Opportunity → Account. Unresolved cycles make a semantic model unusable for queries.

## Limitations

The extend flow doesn't support these capabilities:

- Modifying objects, fields, or relationships in the base semantic model. To change the base, edit it directly in the Semantic Model Builder.
- Extracting data from dashboard queries or widget-level metadata.
- Extracting object descriptions into the generated semantic model.
- Generating granular field or object descriptions.

- **[Start the Extend Flow and Select a Semantic Model to Extend](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_select_model.htm&release=264.0.0&type=5)**  
    Start the CRM Analytics Metadata Bridge, choose to extend an existing semantic model, and select the semantic model to use as the base.
- **[Review Objects in the Base Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_review_existing.htm&release=264.0.0&type=5)**  
    During field mapping, the CRM Analytics Metadata Bridge shows source objects that are already in the base semantic model so you can focus on the objects and fields that the extend flow adds.
- **[Generate the Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_generate.htm&release=264.0.0&type=5)**  
    Review the data model objects that the CRM Analytics Metadata Bridge adds to the base semantic model, and then generate the extended semantic model. Before you generate the extended semantic model, review the objects under Included Data Model Objects. If all the objects that you selected are in the base semantic model, the CRM Analytics Metadata Bridge still creates an extended semantic model that contains no new objects.