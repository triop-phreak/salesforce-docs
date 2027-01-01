---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a408de41c70e3b0bbc427c3d0c6a5a3917fc9ce38f63749863429b5e43df84c
title: Review Your Selections and Deploy the Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_deploy_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c5adecc31353a8a254d95280d6e4ae638208503812b2cbba62767335aa4b165
description: Review your deployment settings before deploying the model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Review Your Selections and Deploy the Model

Review your deployment settings before deploying the model.

![Reviewing the settings for deploying a model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_confirm.png)

1. Verify your selections.
    
    If you want to change anything, click **Edit** to return to a previous screen and change the selection.
2. Click **Deploy**. Einstein deploys this model and, if successful, displays the model in Model Manager.
    
    ![Deployment Succeeded screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_done.png)

After a model is deployed, you can:

- [Compare Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_compare.htm&release=264.0.0&type=5 "Compare metrics for multiple models side by side to see how they stack up against each other. For example, comparing segments in your data can reveal the most important variables in each segment.")
- [Manage Prediction Definitions and Models](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager.htm&release=264.0.0&type=5 "Use the Model Manager to view, configure, and manage prediction definitions and models that have been deployed in your org.")
- [Predict & Improve Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction.htm&release=264.0.0&type=5 "After a model is deployed to Salesforce, Einstein Discovery can use it to get predicted outcomes and suggested improvements in different ways. You can display predictions in Lightning record pages and Experience Cloud sites pages. You can get predictions in CRM Analytics Data Prep, process automation flows, and Flow Builder. You can retrieve predictions and improvements programmatically using the Einstein Prediction Service via REST or Apex API calls.")