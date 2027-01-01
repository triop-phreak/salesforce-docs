---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cb9722230934078f3b5b36486cbe9e58438e0a6658b7479655385b71063d840
title: Create and Deploy a Model for Visit Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_create_and_deploy_a_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_create_and_deploy_a_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8edcb9363e4dc46f3712d6301de3df1e1439269032b30a85193524e236e5b8d5
description: Create a model using the historical order and product survey data to predict visits and orders.
products:
  - Consumer Goods
release: "264"
---
# Create and Deploy a Model for Visit Recommendations

Create a model using the historical order and product survey data to predict visits and orders.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

To create a model from a dataset:

1. In CRM Analytics Studio, click **Create**, then **Model**.
2. Select **Create from Dataset**, and then click **Continue**.
3. [Select the dataset](https://help.salesforce.com/s/articleView?language=en_US&id=sf.bi_edd_story_setup_dataset.htm&type=5).
4. [Select the target variable, model name, and location to save the model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_start.htm&type=5&language=en_US).
5. [Select automatic or manual field selection for analysis](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_options.htm&type=5&language=en_US).
6. [Select variables in your dataset for Einstein to analyze and build a predictive model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_data.htm&type=5&language=en_US).
7. Click Train Model.
8. [Review the model summary](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_setup_analyze.htm&type=5&language=en_US).
9. To deploy a model, open it, click Deploy Model (either from the Model Overview screen or from the model tools dropdown).
10. [Select a target prediction definition or model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_new_existing.htm&type=5&language=en_US).
11. [Select Whether to connect to a salesforce object](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_object.htm&type=5&language=en_US).
12. [Configure segmentation filters](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_filter.htm&type=5&language=en_US) if needed.
13. [Select actionable variables for suggested improvements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_variable.htm&type=5&language=en_US).
14. [Review your selections and deploy the model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_review.htm&type=5&language=en_US).

#### See Also

- [Create and Upload the Model](https://www.salesforceblogger.com/2022/10/25/einstein-discovery-bring-your-own-model-deep-dive/)
- [Deploy the Uploaded Model](https://www.salesforceblogger.com/2022/11/01/einstein-discovery-bring-your-own-model-deployment/)