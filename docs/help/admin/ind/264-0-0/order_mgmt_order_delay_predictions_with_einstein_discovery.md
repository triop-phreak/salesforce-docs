---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f6ef5f5827ef6de724dca37419f4fd3747393065c32dd800540ef32523fe20
title: Order Delay Predictions with Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_order_delay_predictions_with_einstein_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_order_delay_predictions_with_einstein_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4201fc3dcc04d08133ca70616efbd79d5951af3fbc7badd8214329d8361ae598
description: Fulfillment managers can prevent delays in order fulfillment by using predictions from an Einstein Discovery model to identify in-progress orders that are at risk of delay. They can then determine and fix any issues delaying the upcoming tasks and expedite the order delivery. The probability of delay is updated as the order progresses through the orchestration plan.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Delay Predictions with Einstein Discovery

Fulfillment managers can prevent delays in order fulfillment by using predictions from an Einstein Discovery model to identify in-progress orders that are at risk of delay. They can then determine and fix any issues delaying the upcoming tasks and expedite the order delivery. The probability of delay is updated as the order progresses through the orchestration plan.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRMA for Comms, and Order Management licenses</td></tr></tbody></table>

- **[Features for Predicting Order Delay](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_features_for_predicting_order_delay.htm&release=264.0.0&type=5)**  
    The Einstein Discovery model that generates predictions about in-progress orders that are at risk of delay uses these features.
- **[Internal and External Data](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_internal_and_external_data.htm&release=264.0.0&type=5)**  
    Sync the necessary features from specific objects. Prepare the external Order features that are used by the Einstein Discovery model to generate predictions, import the features data into CRM Analytics, and then sync it.
- **[Create an App to Predict Delays in Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_an_app_to_predict_delays_in_order_fulfillment.htm&release=264.0.0&type=5)**  
    Use the Order Delay Predictions template to create an app that generates predictions about in-progress orders that are at risk of delay. The delay prediction is refreshed as the order progresses through the orchestration plan.
- **[Feature Customization](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_feature_customization.htm&release=264.0.0&type=5)**  
    You can extract and use features from your data model by customizing the recipes created by using the Order Delay Predictions template.
- **[Predicted Order Delay Dashboard](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_predicted_order_delay_dashboard.htm&release=264.0.0&type=5)**  
    Show interactive visualizations of predicted delays in order fulfillment by adding the Predicted Order Delay dashboard to the Home page.