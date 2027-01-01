---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad446e9f111875c232e298d557d76c27e56b12ec754e0e29a724cb10d3f59851
title: Einstein Studio Model Predictions for Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_esi_realtime_prediction_for_persnl.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_esi_realtime_prediction_for_persnl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bd78b3733dfdce9649b7836f31d4ad7d77e0bb7156eda8224f563ee881d9ec6
description: Use real-time predictions from Einstein Studio models in Salesforce Personalization targeting rules to refine your personalization decisions. For example, consider you have a predictive model in Einstein Studio that predicts the chances of customers buying an item from your website. You can use this output in your targeting rules to determine the customers eligible for a special discount.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Einstein Studio Model Predictions for Personalization

Use real-time predictions from Einstein Studio models in Salesforce Personalization targeting rules to refine your personalization decisions. For example, consider you have a predictive model in Einstein Studio that predicts the chances of customers buying an item from your website. You can use this output in your targeting rules to determine the customers eligible for a special discount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Professional</strong>, and <strong>Developer</strong> editions with <span>Data 360</span>.</td></tr></tbody></table>

To use the predictions of a model, map the model to data graphs used in personalization points. You can use an existing model or create one. Before you create and map your model, keep these considerations in mind.

- Build your model using Model Builder in Einstein Studio. If you want to use an existing model in Einstein Studio, make sure the model is built using Model Builder. For prerequisites and considerations, see [Use Real-Time Predictions to Drive Personalized Recommendations](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_personalized_recommendations.htm&type=5&language=en_US) .
- Map your model to real-time personalization data graphs.

After you map a model to a data graph, you can use the model's predictions when defining the targeting rules to make real-time personalization decisions. To create and configure targeting rules to use Einstein Studio model predictions, see [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.").