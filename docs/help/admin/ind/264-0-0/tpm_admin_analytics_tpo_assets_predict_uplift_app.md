---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9faee0197b329ec870e1fb56cdf590dae21c82c54a1c67f9d508a8c7f006d4
title: CRM Analytics App Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_assets_predict_uplift_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_assets_predict_uplift_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b70368a6320ef732044640449715ab86985636f49d388fb63aee4c4efdbb1005
description: The CRM Analytics app that you created to predict sales uplift volume contains preconfigured recipes that generate datasets and a model.
products:
  - Consumer Goods
release: "264"
---
# CRM Analytics App Assets

The CRM Analytics app that you created to predict sales uplift volume contains preconfigured recipes that generate datasets and a model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

## Recipes and Datasets

The CRM Analytics app installed based on the template configuration that you created contains this preconfigured recipe.

  
| RECIPE | DESCRIPTION | OUTPUT |
| --- | --- | --- |
| Get Model and Dataset Details | This recipe combines promotional and non-promotional data, aggregates data by account and product category, records predictive model information with the current date, and creates a dataset to store this information. | Model and Dataset |

## Model

The CRM Analytics app installed based on the template configuration that you created contains the Sales Uplift Volume Predictions model. The Model and Dataset node of the Get Model and Dataset Details recipe uses this model to generate predictions on the number of sales units.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Create a KPI definition for storing Einstein Discovery's predicted values and configure relevant tactic templates for uplift prediction. And ensure saving the promotion after generating uplift predictions to retain the predicted values.

#### See Also

- [Create a KPI Definition for a KPI Set](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_kpi_definitions.htm&release=264.0.0&type=5 "Create a KPI definition for a KPI set to predict uplift in a promotion.")
- [Configure Tactic Templates for Uplift](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_configure_promo_tactic_template.htm&release=264.0.0&type=5 "Configure the tactic templates that are related to the promotion template, and define the fields required to use Einstein Discovery’s prediction model for predicting uplift.")