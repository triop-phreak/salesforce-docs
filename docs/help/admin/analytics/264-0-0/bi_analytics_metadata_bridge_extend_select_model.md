---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d046fad8829453d68b3a77bbcdc1ae1ff7ac769b6da574ec0223673030ed33a
title: Start the Extend Flow and Select a Semantic Model to Extend
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_extend_select_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_select_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecfbe2a23fe953745c444a67f6d3ecf4497bb466c94b4ccf749d5efa0029db80
description: Start the CRM Analytics Metadata Bridge, choose to extend an existing semantic model, and select the semantic model to use as the base.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Start the Extend Flow and Select a Semantic Model to Extend

Start the CRM Analytics Metadata Bridge, choose to extend an existing semantic model, and select the semantic model to use as the base.

## Start the CRM Analytics Metadata Bridge Flow

Open the CRM Analytics Metadata Bridge from Setup to start extending an existing semantic model.

1. From Setup, in the Quick Find box, enter Metadata, and then select **CRM Analytics Metadata Bridge**.
2. Click **Start Setup**.
3. In the **Set Up Your Semantic Model** dialog, select **Extend an Existing Semantic Model**, and then click **Next Step**.
    
    ![Selecting the option to extend an existing semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_extend_sm_selecting_extend_option.png)

## Select a Semantic Model to Extend

Select the semantic model to extend with data from your CRM Analytics dashboards.

![Select a source data space and a semantic model to extend](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_extend_flow_select_model.png)

1. Select the **Source Data Space** that contains the semantic model you want to extend.
    
    The bridge lists the semantic models available in the selected data space.
2. Select the semantic model to extend, and then click **Next**.

The bridge shows the base semantic model and source data space at the top of each subsequent step.

Next, complete the steps in the order listed:

- Select the CRM Analytics dashboards that contain the data for your semantic model. This step is the same as the [Review and Select Source Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_from_recipe.htm&language=en_US) step in the new semantic model generation flow.
- Select the recipes and dataflows associated with your selected CRM Analytics dashboards. This step is the same as the [Review Data Recipes and Dataflows](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_from_recipe.htm&language=en_US) step in the new semantic model generation flow.
- [Review Objects in the Base Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_review_existing.htm&language=en_US)