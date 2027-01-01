---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06bc88b62d615401580bae8a8974ca1afc7e03800e9ad90fc7ff811389c07325
title: Automated Prediction Writeback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_automated_prediction_writeback.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_automated_prediction_writeback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a1e3d3ee5667a1c428d12ad03d29919adb39125bc847897e63dbd691ce6007d
description: Use a special prediction field to save prediction scores directly on records.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Automated Prediction Writeback

Use a special prediction field to save prediction scores directly on records.

- **[Display Einstein Predictions Using Automated Prediction Writeback](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction_automated.htm&release=264.0.0&type=5)**  
    When automated prediction writeback fields are configured for a prediction definition that outputs a numerical prediction (regression) or score (binary classification), Einstein Discovery can save predictions directly to Salesforce records for use in reports and list views. Configure automated prediction writeback in Model Manager. After deployment, Einstein scores newly created or updated records in the Salesforce object and writes the score to the prediction field. Only the prediction is written, not the reasons for the prediction or the suggested ways in which to improve the prediction.
- **[Get Predictions With Bulk Scoring](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_score.htm&release=264.0.0&type=5)**  
    You can score predictions on multiple records at a time. For example, use bulk scoring to refresh all prediction scores after you deploy an updated model. You can also run bulk scoring on historical data to see how well your model performs. With bulk scoring, you can score all records, a segment of the records, or records that have not reached the completed state.