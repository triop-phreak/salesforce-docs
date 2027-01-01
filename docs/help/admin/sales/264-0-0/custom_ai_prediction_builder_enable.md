---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c05a56bf35de69d39643e7cde7e351d99ff7445b49efadc78fee2dad8157eaae
title: Enable or Disable a Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 819352683e49a5eeae049e0c5dd05acc33587e16b7ab50ab830c0f1b94af0d37
description: After you build a prediction and review its scorecard, you can decide whether to enable it. Your Einstein Prediction Builder license gives you a certain number of total and enabled predictions. Disabling predictions frees up space and saves prediction settings for later use.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enable or Disable a Prediction

After you build a prediction and review its scorecard, you can decide whether to enable it. Your Einstein Prediction Builder license gives you a certain number of total and enabled predictions. Disabling predictions frees up space and saves prediction settings for later use.

Why enable a prediction?

Enable your prediction to put it to work. Until a prediction is enabled, it’s not scoring records. But don’t take enabling a prediction lightly. Carefully review the prediction’s scorecard for prediction quality, recommended actions, and other details. See [Review Your Prediction’s Scorecard](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_scorecard.htm&release=264.0.0&type=5 "After your prediction is finished building, review its results in the Einstein Prediction Builder scorecard. Check out big-picture metrics, like prediction quality and top predictors. Drill in on details, such as impact, correlation, and weight of each predictor.") on what to look for in the scorecard.

Why disable a prediction?

- Disabling a prediction frees up space. Perhaps you reached the enabled predictions limit. Or, you want to keep the prediction for future use, but for now, want to make the room to put higher priority predictions to work.
- You can clone and edit a disabled prediction. If you want to change a prediction’s settings that you can’t do in Edit mode (such as its name), clone the prediction. With cloning, you build a new prediction, but instead of starting with a blank slate, you tweak the original settings as needed. You then disable or delete the original prediction.
- When you disable a prediction, you stop scoring records. You can always enable the prediction to use it again.

To enable or disable a prediction:

1. On the Einstein Prediction Builder Setup page, click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/custom_ai_prediction_builder_action_arrow.png) to see the actions you can take.
    
    ![Disable prediction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/custom_ai_prediction_builder_disable.png)
2. Click **Enable** or **Disable**.