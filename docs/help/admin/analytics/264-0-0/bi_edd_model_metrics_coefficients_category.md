---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fc2f601e1756dd8d356c73392fa7f770a067009cb21db08fdbc0d6695ca29a1
title: Coefficients Tab for Binary Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_coefficients_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_coefficients_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6786a314dacf72ca7a9b827d71465ae5b81e89834d61d7b9017c683a0428059f
description: A model uses coefficients to calculate a prediction for a specific observation. You can filter the list of coefficients and also download the data in a CSV file.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Coefficients Tab for Binary Classification Use Cases

A model uses coefficients to calculate a prediction for a specific observation. You can filter the list of coefficients and also download the data in a CSV file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to the Coefficients Tab

In Performance, click **Model Evaluation**, then **Coefficients**.

![Coefficients tab, showing variables, values, coefficients, and importance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_coefficients_category.png)

## Metrics on the Coefficients Tab

 
| Metric | Description |
| --- | --- |
| **Number of Variables** | Number of variables in the model. |
| **Number of Variables Including Interactions** | Number of variables plus interactions (two-variable pairs) in the model. |
| **Intercept** | The expected mean value of Y when all X = 0. |
| **Value** | Variable or variable pair used in the model. |
| **Coefficient** | Number that represents the impact that an explanatory variable (or a pair of explanatory variables) has on the outcome variable. The coefficient quantifies the change in the mean of the outcome variable when there is a one-unit shift in the explanatory variables, assuming all other variables in the model remain constant. |
| **Scaled Importance** | Importance relative to other coefficients, starting with a maximum importance of 1. |

You can:

- Filter the list by typing text in the search box.
- Click **Download CSV** to download the model's coefficient values to a CSV file.

#### See Also

- [Metrics for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_category.htm&release=264.0.0&type=5 "The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.")