---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e4429ab907f346342448369ca6b50a33ab4908f41c2e4e18080664c44118721
title: View a Prediction Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e5556e28f1158cb1dc1acce7abc7d1414a383343c441e64a5855a5375cd2fa4
description: Manage a prediction definition and its associated models.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View a Prediction Definition

Manage a prediction definition and its associated models.

To view a prediction definition:

1. Open Model Manager.
2. In the prediction definitions list, click the name of the prediction definition you want to view, or click **View** in the dropdown.
    
    For the selected prediction definition, you see:
    
    - a graph that shows a timeline of the total number of predictions, along with a date range selector
    - a list of models associated with this prediction definition
    - settings panel showing current settings that you can configure, such as automated prediction writeback, automated model refresh, and model quality notifications.
    
    ![Model Manager Overview tab, showing a prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_view.png)
    
    To set up performance monitoring, see [Configure Performance Monitoring for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy.htm&release=264.0.0&type=5 "Configure performance monitoring if you want Einstein Discovery to display performance monitoring charts for a prediction definition. Performance monitoring is available for prediction definitions that use automated prediction writeback.").
3. To view developer settings, click the **Advanced** tab.
    
    ![Model Manager Advanced settings tab for a prediction definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_prediction_definition_advanced.png)
    
     
    | Column | Description |
    | --- | --- |
    | **Prediction ID** | Unique, system-assigned ID for this prediction definition. The Prediction ID appears at the end of the URL after you open a prediction definition. |
    | **Developer Name** | Name of the developer associated with this prediction definition. |
    | **Create Tableau Table Calculation** | Click to create a table calculation snippet for Tableau. See [Get Predictions in Tableau Calculated Fields](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_tableau_script.htm&release=264.0.0&type=5 "It’s easy to get Einstein Discovery predictions in calculated fields. In Model Manager, simply select a prediction definition, generate a Tableau script, and then copy and paste the script into a Tableau calculated field."). |