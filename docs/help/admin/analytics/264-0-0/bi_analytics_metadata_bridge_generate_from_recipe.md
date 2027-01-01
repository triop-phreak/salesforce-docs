---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8e0dcc78ed84d9a86cfd671256fa6c98eb3a6710b5241905e1a458b142267d0
title: Start the CRM Analytics Metadata Bridge and Select Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_generate_from_recipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_from_recipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45583893674a2d586dad77aaa0a4ec7d888323f38f34638ca4b999aa19e1fcc1
description: Start the CRM Analytics Metadata Bridge to select your CRM Analytics dashboards from the populated list to find the recipes and dataflows to use for semantic model generation.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Start the CRM Analytics Metadata Bridge and Select Your Data

Start the CRM Analytics Metadata Bridge to select your CRM Analytics dashboards from the populated list to find the recipes and dataflows to use for semantic model generation.

## Start the CRM Analytics Metadata Bridge Flow

Open the CRM Analytics Metadata Bridge from Setup to create a new semantic model.

1. From Setup, in the Quick Find box, enter Metadata, then select **CRM Analytics Metadata Bridge**.
2. Click **Start Setup**.
    
    ![CRM Analytics Metadata Bridge reports landing page with the Start Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_start_setup.png)
3. Select **Generate New Semantic Model**.
    
    ![Selecting generate new semantic model in CRM Analytics Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_gen_new_sm.png)
    
    Selecting a new semantic model goes directly to reviewing your dashboards, while extending an existing model prompts you to select the target model before reviewing dashboards.

## Review and Select Source Dashboards

After selecting the semantic model type, review and confirm the dashboards to use as data sources.

![Selecting data space and source dashboards for new semantic models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_select_source_dashboards.png)

1. Select the **Data Space** to use when the bridge creates data objects.
2. Review the pre-selected CRM Analytics dashboards.
    
    The bridge uses these dashboards to determine which recipes, dataflows, and data objects to include.
3. Deselect any dashboards that you don't want to include, or use **Add More Dashboards** to add more.
4. Click **Next**.

## Review Data Recipes and Dataflows

Review and confirm the recipes and dataflows the bridge extracted from your selected dashboards to use for data lake object creation.

![Selecting data recipes and dataflows for new semantic models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_select_data_recipes_dataflows.png)

1. Review the recipes and dataflows list created from the dashboards that you selected in the previous step.
2. Deselect any data sources that you don't want to use for data lake mapping, or use **Add More Recipes and Dataflows** to add more.
3. Click **Next**.

Continue to [Map Fields for Data Lake Object Generation](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&language=en_US).