---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bbf7b6530d67f2926223f5fcd074655e3fb41c76994047b77fa76d058194ec2
title: Input Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_input_features_predict_uplift_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_input_features_predict_uplift_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea2a2e073aab5e6dc4536644926cf0507e4c191faf3fe3a52b42d0e154825d35
description: Select input features from a set of calculated values when creating the Predict Sales Uplift Volume app.
products:
  - Consumer Goods
release: "264"
---
# Input Features

Select input features from a set of calculated values when creating the Predict Sales Uplift Volume app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

 
| INPUT FEATURE LABEL | DESCRIPTION |
| --- | --- |
| Product ID | A unique identification number assigned to a product. |
| Discount Percentage | The percentage by which the product's price is reduced during a promotional period. |
| Average Last 3 Weeks Sales for Non-Promotional Products | The average number of units sold in the past three weeks for products not currently under promotion. |
| Tactic 1 - Tactic 10 | Stores information on promotional tasks carried out by retailers to increase sales. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Select only the relevant features when training the uplift prediction model. Use the same features you selected during the training in the API call. The selected tactics should align with the tactic template configuration in TPM for accurate uplift predictions.

#### See Also

- [Configure Tactic Templates for Uplift](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_configure_promo_tactic_template.htm&release=264.0.0&type=5 "Configure the tactic templates that are related to the promotion template, and define the fields required to use Einstein Discovery’s prediction model for predicting uplift.")