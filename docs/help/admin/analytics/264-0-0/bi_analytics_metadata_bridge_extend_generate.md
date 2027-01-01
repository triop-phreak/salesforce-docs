---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88770c8ba254367eb489a1c3f903b518132f2bee83ef0b4426164f9dc5be4b7
title: Generate the Extended Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_extend_generate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_generate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f44a19215a33e83bef95672ab86d660e12eaa520b4c6e6cf767016c1587087
description: Review the data model objects that the CRM Analytics Metadata Bridge adds to the base semantic model, and then generate the extended semantic model. Before you generate the extended semantic model, review the objects under Included Data Model Objects. If all the objects that you selected are in the base semantic model, the CRM Analytics Metadata Bridge still creates an extended semantic model that contains no new objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Generate the Extended Semantic Model

Review the data model objects that the CRM Analytics Metadata Bridge adds to the base semantic model, and then generate the extended semantic model. Before you generate the extended semantic model, review the objects under Included Data Model Objects. If all the objects that you selected are in the base semantic model, the CRM Analytics Metadata Bridge still creates an extended semantic model that contains no new objects.

![Generate a semantic model using the extended flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_generate_extended_sm.png)

1. Enter a **Semantic Model Name** and **Semantic Model API Name**.
2. Select the **Tableau Next Workspace** to assign to the semantic model.
3. Enter a **Semantic Model Description**.
4. Under **Included Data Model Objects**, review the data model objects and fields the bridge adds to the extended semantic model.
    
    The Included Data Model Objects table lists only the new DMOs that the bridge adds to the extended semantic model. DMOs already in the base semantic model aren't listed.
5. Click **Generate Semantic Model**.

After the bridge generates the extended semantic model, a success message shows the semantic model name. The base semantic model isn't modified. To open the extended semantic model in the Semantic Model Builder, click **View Model**. For more information on working with semantic models, see [Structure Data within a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm&language=en_US).

To return to the extended semantic model later, use the History section on the CRM Analytics Metadata Bridge landing page. For more information, see [View Semantic Model History](https://help.salesforce.com/s/articleView?id=analytics.bi_analtyics_metadata_bridge_history.htm&language=en_US).