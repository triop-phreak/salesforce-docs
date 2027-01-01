---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2659cd3e305426586f149cc1891bd2e5bef8ab474e5015dd4087f1dbbf0c824d
title: Update the Prediction Data in Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_ed_update_prediction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_ed_update_prediction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34c5a2c64afcdc78b457a2d08b542805eef4321462f1ebba1dface05081f770a
description: Use Einstein Discovery predictions to generate visit recommendations. You can do so by creating an output connection to map the predictions to your Salesforce org, and then creating a recipe that writes the revenue prediction data in the output connection. The output node in the recipe contains the output connector, a custom object, and the mapping from the dataset to the Salesforce object.
products:
  - Consumer Goods
release: "264"
---
# Update the Prediction Data in Salesforce Org

Use Einstein Discovery predictions to generate visit recommendations. You can do so by [creating an output connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5&language=en_US) to map the predictions to your Salesforce org, and then [creating a recipe](https://help.salesforce.com/s/articleView?id=sf.sdp_prepare_create_recipe.htm&type=5&language=en_US) that writes the revenue prediction data in the output connection. The output node in the recipe contains the output connector, a custom object, and the mapping from the dataset to the Salesforce object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

When you use custom objects to map predictions to Salesforce org, always map the data to these custom fields.

   
| Custom Field Name | Description | API Name | Custom Field Type |
| --- | --- | --- | --- |
| Id | To load insights into the AI Visit Recommendation reason, in the Map node of the Next Best Action strategy, map Record Id to the EDInsightsId field. |   |   |
| model\_score | Contains the score from the model. For example, the revenue uplift score of retail\_store for the interval between start\_date and end\_date (both inclusive). | model\_score\_\_c | Number |
| predictor1 | Contains the value of the top contributor for model\_score. | predictor1\_\_c | Text |
| predictor2 | Contains the value of the second top contributor for model\_score. | predictor2\_\_c | Text |
| predictor3 | Contains the value of the third top contributor for model\_score. | predictor3\_\_c | Text |
| impact1 | Contains the impact of the top contributor for model\_score. | impact1\_\_c | Number |
| impact2 | Contains the impact of the second top contributor for model\_score. | impact2\_\_c | Number |
| impact3 | Contains the impact of the third top contributor for model\_score. | impact3\_\_c | Number |
| start\_date | Contains the start date of the interval in yyyy-mm-dd format for which model\_score is valid. | start\_date\_\_c | Date |
| end\_date | Contains the end date of the interval in yyyy-mm-dd format for which model\_score is valid. | end\_date\_\_c | Date |
| retail\_store | Contains the retail store ID for which model\_score is applicable. | retail\_store\_\_c | ID or Text |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)

Tip If you want the visit recommendation object to display appropriate predictions, configure the model score, top three predictors, top three impacts, and the retail store in the output node.