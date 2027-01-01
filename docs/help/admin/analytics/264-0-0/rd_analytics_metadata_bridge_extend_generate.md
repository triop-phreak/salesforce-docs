---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8924188b35c08e36525ca041e50aaa61972ca1039421a4536135cc4d6adea11
title: Generate the Extended Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_extend_generate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_extend_generate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3be5dec81053be3f22fd729b2656f87a33692ca8bb3781a37696497e79591e4
description: Review the data model objects that the Reports Metadata Bridge adds to the base semantic model, and then generate the extended semantic model. Before you generate the extended semantic model, review the objects under Included Data Model Objects. If all the objects that you selected are in the base semantic model, the Reports Metadata Bridge still creates an extended semantic model that contains no new objects.
products:
  - Cross Cloud
release: "264"
---
# Generate the Extended Semantic Model

Review the data model objects that the Reports Metadata Bridge adds to the base semantic model, and then generate the extended semantic model. Before you generate the extended semantic model, review the objects under Included Data Model Objects. If all the objects that you selected are in the base semantic model, the Reports Metadata Bridge still creates an extended semantic model that contains no new objects.

![Generate an extended semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_generate_extended_semantic_model.png)

1. Enter a **Semantic Model Name** and **Semantic Model API Name**.
2. Confirm the **Tableau Next Workspace** to assign to the semantic model.
3. Enter a **Semantic Model Description**.
4. Under **Included Data Model Objects**, review the data model objects and fields that the bridge adds to the extended semantic model.
    
    The Included Data Model Objects table lists only the new DMOs that the bridge adds to the extended semantic model. DMOs already in the base semantic model aren't listed.
5. Click **Generate Semantic Model**.

After the bridge generates the extended semantic model, a success message shows the semantic model name. The base semantic model isn't modified. To open the extended semantic model in the Semantic Model Builder, click **View Model**. For more information on working with semantic models, see [Structure Data within a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm&language=en_US).

To return to the extended semantic model later, use the History section on the Reports Metadata Bridge landing page. For more information, see [View Semantic Model History](https://help.salesforce.com/s/articleView?id=analytics.rd_analtyics_metadata_bridge_history.htm&language=en_US).