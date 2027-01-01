---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb4c25bc1a4f6be13956fcd33d693512dcfe556459d007be364b2e3ed1c99659
title: Configure Your Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_configure_usecases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_usecases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdec08e0c1dc05928eebc391233b15f30348addbaca937e30f77324be73bf567
description: Select machine learning models and configure feature extractors for use cases. Save computed features and prediction results in records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Your Use Case

Select machine learning models and configure feature extractors for use cases. Save computed features and prediction results in records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_usecases_prerequisites.htm&release=264.0.0&type=5)**  
    Before you configure a use case, create a Einstein Discovery model and deploy the generated predictive model. If your use-case requires features to be computed in real time, configure an Apex class with the feature extraction logic. Determine the objects and fields that you want to store the computed features and prediction results in.
- **[Select a Predictive Model](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_usecase_model.htm&release=264.0.0&type=5)**  
    Select the predictive model that you deployed to get predictions for your use case.
- **[Configure a Feature Extractor](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_configure_feature_extractor.htm&release=264.0.0&type=5)**  
    For use cases that you create, configure feature extractors to compute features in real time or in batches, or upload sample features that the predictive model can use to generate predictions. For auto-generated use cases that require features computed in real time, you can extend the configuration of a partially suitable feature extractor by adding other feature extractors with your configured Apex classes. Or, you entirely update the configuration by using another feature extractor instead of the default feature extractor. The predictive model uses the features computed based on the configuration to generate predictions.
- **[Specify the Maximum Number of Insights, Suggestions, and Recommendations](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_define_suggestions_and_insights_count.htm&release=264.0.0&type=5)**  
    Specify the maximum number of suggestions, insights, and recommendations that you want to generate for your use case. Specify a percentage to show only those suggestions that improve the prediction score greater than that percentage.
- **[Save Computed Features and Prediction Results](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_save_features_and_predictions.htm&release=264.0.0&type=5)**  
    Save computed features, the prediction score, insights about the prediction score, and suggestions to improve the prediction score in records.