---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b1273a7159e5666ddfcb961d28c19b740261436794039f65b169cead7e71180
title: Input Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_likelihood_of_contacts_predictions_input_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_contacts_predictions_input_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c87f8899c6ad2b76f5761f4f4252435826636286d3c85261d67f2c90bdcdd9ce
description: Select input features from a set of calculated values to get predictions about the likelihood of your non-advocate contacts referring their friends.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Input Features

Select input features from a set of calculated values to get predictions about the likelihood of your non-advocate contacts referring their friends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

 
| Input Feature Label | Description |
| --- | --- |
| Days Since Contact Creation | The difference between the current date and the contact's creation date. |
| Case Count in Last 30 Days | The number of cases created in the last 30 days. |
| Case Count in Last 90 Days | The number of cases created in the last 90 days. |
| Transaction Amount In Last 90 Days | The total transaction amount associated with contacts in the last 90 days. |
| Unique Product Count | The count of unique products associated with contacts. |
| Transaction Amount In Last 30 Days | The total transaction amount associated with contacts in the last 30 days. |
| Transactions In Last 30 Days | The number of transactions made by contacts in the last 30 days. |
| Days Since Last Transaction Activity | The number of days since the last transaction activity by the contact. |
| Contact Age | The age of the contact, measured in years since the contact was created. |
| Transactions In Last 90 Days | The number of transactions made by contacts in the last 90 days. |
| Transaction Amount | The total amount associated with transactions made by contacts. |
| Case Count | The count of cases created over a lifetime. |
| Transaction Count | The number of transactions made over the lifetime. |

- **[Prepare Orders and Order Items Dataset](https://help.salesforce.com/s/articleView?id=mktg.referral_likelihood_of_contacts_prepare_orders_and_order_items_dataset.htm&release=264.0.0&type=5)**  
    During the template configuration, you can select an external Orders and Order Items dataset in the Scoring Framework for feature calculations. Prepare the dataset that you want the app to use for generating predictions.