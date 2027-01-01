---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cbfc995a93125d5adffefd27be760a8dbeb9434d6e1d5542cff181ae9c9248
title: Generate Your Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_generate_semantic_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_semantic_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37d10412d9af06bfa693f55c27ca02e12ed3ffaff794f5b4fd2a17bac0c7921a
description: Name your semantic model, associate it with a Tableau Next workspace, and generate it from your mapped data objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Generate Your Semantic Model

Name your semantic model, associate it with a Tableau Next workspace, and generate it from your mapped data objects.

![Generate semantic model page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_generate_semantic_model.png)

For semantic model extensions, the bridge pre-fills the name, API name, and workspace details.

1. Enter a **Semantic Model Name** and **Semantic Model API Name**.
2. Select the **Tableau Next Workspace** to assign to the semantic model.
3. Enter a **Semantic Model Description**.
4. Under **Included Data Model Objects**, review the data model objects and fields the bridge includes.
5. Click **Generate Semantic Model**.

After the bridge generates the semantic model, a success message shows the semantic model name. To open it in the Semantic Model Builder, click **View Model**. For more information on working with semantic models, see [Structure Data within a Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm&language=en_US).