---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6494a2b2a7790a3f1eb5c878a23f63333109eeae57611c03f61f9f19c868cd0e
title: Start the Reports Metadata Bridge and Select Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_generate_from_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_generate_from_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c47de9e397dceb5770cfd11edeb3954bfd3436b23a8c584ed6b9fe655b91ed8
description: Start the Reports Metadata Bridge to select your Lightning Experience report types from the populated list to find the source data objects to use for semantic model generation.
products:
  - Cross Cloud
release: "264"
---
# Start the Reports Metadata Bridge and Select Your Data

Start the Reports Metadata Bridge to select your Lightning Experience report types from the populated list to find the source data objects to use for semantic model generation.

## Start the Reports Metadata Bridge Flow

Open the Reports Metadata Bridge from Setup to start creating a new semantic model.

1. From Setup, in the Quick Find box, enter Metadata, then select **Reports Metadata Bridge**.
2. Click **Start Setup**.
    
    Reports Metadata Bridge landing page with the Start Setup button
    
    ![Reports Metadata Bridge landing page with the Start Setup button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_start_setup.png)
3. In the **Set Up Your Semantic Model** window, select **Generate New Semantic Model**, and click **Next Step**.
    
    ![Selecting the generate new semantic model option in the Reports Metadata Bridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_analytics_metadata_bridge_gen_new_sm.png)
    
    Selecting a new semantic model goes directly to reviewing your report types, while extending an existing model prompts you to select the target model before reviewing the report types.

## Review and Select Source Reports

After selecting a semantic model, choose the source reports whose data you want to include in your semantic model.

![Select data space and source reports for new semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_select_reports_for_new_sdm.png)

1. Select the **Data Space** to use when the bridge creates data objects.
2. In **Review and Select Source Reports**, select the required Lightning Experience source reports that contain the data you want to transform into a semantic model. The Reports Metadata Bridge preselects report types based on how many reports reference them.
    
    The bridge uses these reports to determine which data objects to include.
3. (Optional) To add additional reports, click **Add More Reports**. Select the reports to add, and then click **Save**.
    
    The bridge traces each report that you add through its report type to the underlying objects, and includes those objects in your semantic model.
4. Click **Next**.

Next, complete the following steps in the order listed. These steps are identical to those in the CRM Analytics Metadata Bridge.

- [Map Fields and Generate Data Lake Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&language=en_US)
- [Map Fields and Generate Data Model Objects](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dmo.htm&language=en_US)
- [Generate Your Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_semantic_model.htm&language=en_US)