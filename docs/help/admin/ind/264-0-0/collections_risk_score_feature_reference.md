---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c49c13be28959e6bd7368fc24f17a674d7c2b7cd6293b4784fcf6be4b8f690
title: Overview of Features and Assets of Tableau Next App for Collections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_feature_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_feature_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36c7ed73520c1e82e1a2632dd87f0e0aa826642dcaaa5332b197bbb0d8eb81a0
description: Review these input features and assets that are used when installing and configuring the Tableau Next app for Collections by using the Scoring Framework configuration template type, Collections Risk Score.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Overview of Features and Assets of Tableau Next App for Collections

Review these input features and assets that are used when installing and configuring the Tableau Next app for Collections by using the Scoring Framework configuration template type, Collections Risk Score.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

## Input Features

The Collections Risk Scoring template configuration includes a set of predefined fields that you can select as input features for training and scoring the predictive AI model.

 
| Input Feature Label | Description |
| --- | --- |
| Total Charges | The total interest and fees associated with a collection plan. |
| Due Date Quartile | The week of the year the due date falls on. |
| Collection Life | The number of days between the due date and the closed date. |
| Reason Code | A unique code that represents the collection plan reason. |
| Reason | The reason for initiating the collection process, including non-payment of bills, bankruptcy, outstanding invoices, and deceased account holders. |
| Recovery Chances | The likelihood of a collection being successfully paid. |

## Assets

When you install the Tableau Next app for Collections, these assets are installed. You can customize these assets according to your business requirements.

- Training Batch Data Transform: This batch data transform is created and run during the Tableau Next app installation. The name of the training batch data transform is in the format, <app name> Training BDT. For example, if the app name is Collections, the training batch transform name is Collections Training BDT. It collects data from multiple relevant Data Model objects based on the configuration and creates the flattened training data in a new transform Data Model Object. The newly created Data Model Object 's name is in the format, <App name> RiskScore. For example, if your app name is Collections, the Data Model Object name is Collections RiskScore. The training batch data transform uses historical Collections data to train the predictive model.
- Einstein Predictive AI Model: The model is created during the Tableau Next app installation. Train the model by using the training data. This model's configuration is derived from the predefined template, Collections Risk Scoring template configurations. The predictive AI model's name is Collections Risk Score, and you can view it in Einstein Studio.
- Scoring Batch Data Transform: This batch data transform is created and run during the Tableau Next app installation. The name of the scoring batch data transform is in the format, <app name> Scoring BDT. For example, if the app name is Collections, the scoring batch transform name is Collections Scoring BDT. It collects data from multiple relevant Data Model objects based on the configuration, and also collects new and in progress Collection Plan data. Uses the trained Einstein Model to assign the risk scores on them. The consolidated data, along with risk scores is stored in a Transform Data Model object named <App name> Risk Score.

#### See Also

- [_Salesforce Help:_ Predictive Model Monitoring](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_monitor.htm&language=en_US)