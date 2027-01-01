---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5ad4c0b7cc8720f01412139433ca9558c2ad4325a7e1bc9b59eca765f00b594
title: Compare Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d03482ebf8ca972dac521ba46332adfa7197be74f32b9676237a1cb90c37b2
description: Compare metrics for multiple models side by side to see how they stack up against each other. For example, comparing segments in your data can reveal the most important variables in each segment.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Compare Models

Compare metrics for multiple models side by side to see how they stack up against each other. For example, comparing segments in your data can reveal the most important variables in each segment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

To compare models:

1. In Model Metrics, click **Compare to another model**.
    
    ![Select two or more models to compare](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_compare.png)
2. Select two or three models to compare.
    
    ![Select two or more models to compare](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_compare_select.png)
3. Click **Show Comparison**.
    
    Einstein Discovery compares the selected models, and then opens a new tab showing an overview of the results.
    
    ![Side-by-side summary comparison of selected models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_compare_overview.png)
    
     
    | Name | Description |
    | --- | --- |
    | **Model Name** | Name of the model. |
    | **Dataset** | Name of the dataset associated with the model. |
    | **Model Type** | Type of model. Example: RegressionGLM |
    | **Created Date** | Model version date. |
4. To view comparative metrics, click the **Metrics** tab.
    
    ![Comparative metrics for the selected models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_compare_metrics.png)
5. To view the top correlations in the data, click the **Data** tab.
    
    ![Top correlations for the selected models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_compare_data.png)