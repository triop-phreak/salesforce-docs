---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8c8a56402ac8ffc5597bae669731d12ea39f7391f0f47e11046f23e56b3e7d9
title: Build Your Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_create_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_create_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b95f296b0eb1530ba8aefa2f4748f8bd4b80f900dc9074ab7e52e943bfeb3a
description: With Einstein Prediction Builder, make custom predictions about what happens next in your business without writing any code. After you decide what you want to predict, the field you want to predict values for, and what object contains that field, you’re ready to build.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Build Your Prediction

With Einstein Prediction Builder, make custom predictions about what happens next in your business without writing any code. After you decide what you want to predict, the field you want to predict values for, and what object contains that field, you’re ready to build.

Build AI predictions with clarity and ease. Guided Setup flow walks you through building predictions using learning cards, info bubbles, notifications, and Salesforce Help.

1. From Setup, in the Quick Find box, enter Einstein Prediction Builder. Then select **Einstein Prediction Builder**. Or, in Setup Home, on the Einstein Prediction Builder tile, click **Get Started**.
2. If it’s your first time using Einstein Prediction Builder, on the splash page, click **Get Started**. Otherwise, skip to the next step.
3. Click **New Prediction**.
4. On the Name & Type page, name your prediction. For example, Annual Revenue Prediction.
5. Tab or click in the next field to auto-populate the API name.
6. Tab or click in the next field to describe the prediction.
7. Choose your prediction type. the For example, to predict whether customers register for a particular event, you can choose the Yes/No prediction. Or, to predict how much revenue you'll make this year, choose the Number prediction. Then click **Next**.
8. On the Object page, select the object that contains the field that you want to predict values for. To quickly find an object, enter its name in the search field. Then click **Next**.
    
    ![Select Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_select_object_guided_setup.png)
9. You can optionally focus the prediction on a specific segment in your dataset. On the Segment page, click **Segment of {Object}**, for example, Segment of Account. Then click **Save & Next**.
10. On the Example Records page, define your yes and no examples. Then click **Save & Next**.
    
    ![Prediction Question Type page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_question_type_guided_setup.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note By default, Einstein only scores records that aren’t in your example set. Use filters to define which records to score.
11. On the Included Fields page, deselect fields that you want Einstein to consider for your prediction.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note When building a prediction, you can select and deselect fields to include in your prediction model. By default, all fields are selected. When you deselect specific fields, the prediction is built using only the remaining selected fields.
12. On the Records to Predict page, select which the records you want Einstein to predict. Then click **Next**.
13. On the Score Field page, name the field that will store your prediction scores. For example, Predicted Annual Revenue.
14. Tab or click in the next field to auto-populate the score field API name. Then click **Save & Next**.
    
    ![Define Score Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_scoring_settings_guided_setup.png)
15. On the Review & Build page, review your prediction settings carefully. To make changes, go back to the page where you want to make updates. Then click **Next** to get back to the Review & Build page again.
16. When ready, click **Build Prediction**.
17. Check back later to review your prediction’s scorecard before you decide whether to enable your prediction. After you enable the prediction, Einstein checks records hourly and provides new scores for records that changed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note You can’t edit predictions in enabled or pending status. To edit a prediction that’s enabled, first disable it so you can change your settings.

- **[Segment Your Data](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_segment_guided_setup.htm&release=264.0.0&type=5)**  
    When you build a prediction in Einstein Prediction Builder, you can also focus your prediction on a specific segment of your dataset. For example, to only look at data for a particular region or industry. With segments, you can get more useful predictions by excluding records that aren’t relevant to your prediction.
- **[Check Your Data](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_data_checker_guided_setup.htm&release=264.0.0&type=5)**  
    Data Checker automatically validates your data and alerts you as you build a prediction. It provides feedback in real time so you can catch issues early.
- **[Define Your Prediction Set](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_prediction_set_guided_setup.htm&release=264.0.0&type=5)**  
    You can define the set of records that Einstein provides prediction results, _scores_, for. This set of records is your prediction set or scoring set (as known by data scientists). By default, Einstein scores all records that aren’t included in your example set. You can choose to have Einstein score records in your example set, or you use filters to choose a specific set of records to score.
- **[Define Scoring Settings](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_scoring_settings_guided_setup.htm&release=264.0.0&type=5)**  
    When Einstein scores records, these results are stored in a custom field called the score field. You must give the field a new name and API name each time you create a prediction or clone an existing one.