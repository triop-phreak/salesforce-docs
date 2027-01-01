---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a292742f5ade3f23b5b81857cb6ff58efe4161c8dd757c4cddac7f3ac56f10
title: Start the Extend Flow and Select Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_extend_select_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_extend_select_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd3b0a2959abc4786fcf55e89f1418604c665c7da8ad2f2f3f46809f474addaf
description: Start the Reports Metadata Bridge, choose to extend an existing semantic model, and select the semantic model to use as the base.
products:
  - Cross Cloud
release: "264"
---
# Start the Extend Flow and Select Your Data

Start the Reports Metadata Bridge, choose to extend an existing semantic model, and select the semantic model to use as the base.

## Start the Reports Metadata Bridge Flow

Open the Reports Metadata Bridge from Setup to start extending an existing semantic model.

1. From Setup, in the Quick Find box, enter Metadata, and then select **Reports Metadata Bridge**.
2. Click **Start Setup**.
3. In the **Set Up Your Semantic Model** dialog, select **Extend an Existing Semantic Model**, and then click **Next Step**.
    
    ![Select the option to extend an existing semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_analytics_metadata_bridge_selecting_extend_existing_model.png)

## Select a Semantic Model to Extend

Select the semantic model to extend with data from your Lightning Experience report types.

![Select the data space and select a semantic model to extend](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_select_sdm_to_extend.png)

1. Select the **Source Data Space** that contains the semantic model you want to extend.
    
    The bridge lists the semantic models available in the selected data space.
2. Select the semantic model to extend, and then click **Next**.

The bridge shows the base semantic model and source data space at the top of each subsequent step.

## Review and Select Source Reports

After selecting a semantic model, choose the report types whose data you want to include in your semantic model.

![Select the source reports to use in your semantic model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_reports_metadata_bridge_review_and_select_source_reports.png)

1. In **Review and Select Source Reports**, select the Lightning Experience report types that contain the data you want to transform into a semantic model. The Reports Metadata Bridge preselects report types based on how many reports reference them.
    
    The bridge uses these reports to determine which data objects to include.
2. (Optional) To add additional reports, click **Add More Reports**. Select the reports to add, and then click **Save**.
    
    The bridge traces each report that you add through its report type to the underlying objects, and includes those objects in your semantic model.
3. Click **Next**.

Next Steps in the Flow:

- [Review Objects in the Base Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_extend_review_existing.htm&language=en_US)
- [Generate the Extended Semantic Model (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_extend_generate.htm&language=en_US)