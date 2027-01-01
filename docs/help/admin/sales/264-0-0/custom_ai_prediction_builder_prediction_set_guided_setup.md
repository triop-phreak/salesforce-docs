---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2edd0fe25e9e271148e0d8f5bb4251ef0049b22c1e0ddef6aa1592278880ba94
title: Define Your Prediction Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_prediction_set_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_prediction_set_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 651e30db9846a79f6b7d7089937f2606ab9c05aaa4918df121db87f8c165772d
description: You can define the set of records that Einstein provides prediction results, scores, for. This set of records is your prediction set or scoring set (as known by data scientists). By default, Einstein scores all records that aren’t included in your example set. You can choose to have Einstein score records in your example set, or you use filters to choose a specific set of records to score.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Define Your Prediction Set

You can define the set of records that Einstein provides prediction results, _scores_, for. This set of records is your prediction set or scoring set (as known by data scientists). By default, Einstein scores all records that aren’t included in your example set. You can choose to have Einstein score records in your example set, or you use filters to choose a specific set of records to score.

1. Start building a prediction.
2. After you select which records to use as examples, select the records that you want to include in your prediction set.
    
    ![Define Prediction Set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_define_prediction_set_guided_setup.png)
3. Choose to score only records that aren’t in the example set, score only records in the example set, or score specific records. If you choose to score specific records, add your filter conditions and logic.
    
    ![Set Conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_define_prediction_set_filter_guided_setup.png)
4. Click **Save & Next**.