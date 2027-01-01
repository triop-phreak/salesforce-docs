---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05158bb87f7b6b7fb323b9bd9200ce820368cae201d50993327cec64828caef
title: Scoring Framework Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_scoring_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_scoring_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca318b5cded434b22b12873d1140b23f013ef73681f37e47d932d4f7404c09a8
description: Pitch the right products to customers and boost your revenue by analyzing customers’ likelihood of purchasing financial assets. Decrease customer attrition by taking steps based on the customer’s likelihood of churning. Sell an asset to an interested customer based on predictions and increase your customer’s assets under management. Get prediction scores based on the data of your accounts and contacts.
products:
  - Financial Services
release: "264"
---
# Scoring Framework Predictions

Pitch the right products to customers and boost your revenue by analyzing customers’ likelihood of purchasing financial assets. Decrease customer attrition by taking steps based on the customer’s likelihood of churning. Sell an asset to an interested customer based on predictions and increase your customer’s assets under management. Get prediction scores based on the data of your accounts and contacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Lightning Experience where <span>Financial Services Cloud</span>, CRM Analytics for <span>Financial Services Cloud</span>, AI Accelerator, and Scoring Framework are enabled</td></tr></tbody></table>

To get predictions about customers’ likelihood of purchasing financial assets, likelihood of churning, or likelihood of adding assets, create a CRM Analytics template configuration in Scoring Framework with Prediction Scores (Financial Services Cloud) as the template configuration type.

- If you want to define a predefined target variable to get predictions about customers’ likelihood of purchasing financial assets, select **Accounts Have Newly Purchased Financial Accounts (Likelihood to Purchase)** or **Accounts Have Associated Opportunities That Are Closed (Likelihood to Purchase)**.
- If you want to define a predefined target variable to get predictions about customers’ likelihood of churning, select **Account Status Has Changed to Inactive (Likelihood to Churn)**.
- If you want to define a predefined target variable to get predictions about customers’ likelihood of adding assets, select **Assets Under Management Have Increased for Accounts (Likelihood to Add Assets)**.

To get predictions based on the data of your accounts and contacts, create a CRM Analytics template configuration in Scoring Framework with Prediction Scores for Accounts or Contacts (Financial Services Cloud) as the template configuration type and define a custom target variable.

The apps created based on the template configuration contain these preconfigured recipes.

  
| Recipe | Description | Output |
| --- | --- | --- |
| Get Data to Generate Example Dataset | The recipe creates a dataset that’s used to generate an example dataset by evaluating account snapshot data, financial account snapshot data, tasks, events, cases, and data from the object selected to train the model. | Example Dataset |
| Get Example Dataset | The recipe creates a dataset that Einstein learns from by evaluating account snapshot data, financial account snapshot data, the dataset created by the Get Data to Generate Example Dataset recipe, and data from the object selected to train the model. | Example Dataset |
| Prediction Dataset | The recipe creates a dataset based on which Einstein generates predictions by evaluating financial accounts, financial account charges and fees, leads, tasks, cases, and data from the object that you want to get predictions for. | Prediction Dataset |
| Get Financial Services Cloud Predictions | The recipe generates predictions and the top three factors that possibly impact the predictions by evaluating the prediction dataset. | Writes prediction details and the top three predictors to the writeback object’s field that’s selected when setting up the template configuration in Scoring Framework. |

You can modify the recipes in these scenarios.

- Your schema deviates from the Financial Services Cloud schema.
- A custom field of an existing entity changes.
- The storage of feature data changes from an existing entity to a custom entity.
- The data doesn’t load properly.
- The app stops working because of incorrect data values.

#### See Also

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleView?id=ind.create_and_set_up_template_configurations.htm&type=5&language=en_US)
- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)