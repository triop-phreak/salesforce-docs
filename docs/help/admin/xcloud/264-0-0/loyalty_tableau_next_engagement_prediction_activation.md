---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38ced7c95312aa7c4779ed4e5ab74aba7370cbd563fb4ba9b0e1467cbeb68652
title: What Happens When Engagement Prediction Activation is Complete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_engagement_prediction_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_engagement_prediction_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d0d6d85b42269a95da2d282f2ba1f1391c13010a2333d0c432fe25c6eea9f0e
description: When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store engagement predictions.
products:
  - Loyalty Management
release: "264"
---
# What Happens When Engagement Prediction Activation is Complete

When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store engagement predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

When activation completes, Salesforce creates the following resources.

- A Tableau Next app, including workspace, semantic data model, visualizations and dashboards.
- An AI Model in Data Cloud with the Scoring Framework template configuration name prefix.
- Training and scoring batch data transforms.
    
    - A training data transform with the Train Model suffix.
    - A scoring data transform with the Predict Engagement suffix.
    
    To learn how to access and manage batch data transforms, see Batch Data Transforms.
- A data model object (DMO) that stores the engagement scores is created. Open the scoring data transform to see the data model object information.
- The scoring batch data transform predicts engagement scores and writes them to the DMO.