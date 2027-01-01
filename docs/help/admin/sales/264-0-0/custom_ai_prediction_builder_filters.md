---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6b07379efeb54dc9fc0dbb5b31b2c19b19cc7626ac6d39cbfca84528afac0f7
title: Prediction Data Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287ca58711da8db52c258a27d33a5e4afa7db4eaa7b1fdde6ad1b8b48657d867
description: When using Einstein Prediction Builder, it’s helpful to understand some terms we use for sets of data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Prediction Data Terminology

When using Einstein Prediction Builder, it’s helpful to understand some terms we use for sets of data.

One of the first steps in building a prediction is to select the object that contains the field you’re predicting. The set of records on that object is your overall dataset. For example, you want to predict your prospects’ likelihood to attend an event. So your prediction is based on the Lead object. You have 544 leads. That’s your dataset.

![Dataset diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_dataset_diagram.png)

After selecting an object, you have the option to focus your prediction on a segment of your data. You use condition logic to filter your dataset, which creates a subset of that data. For example, you’re interested in only your leads from non-banking industries. Your segment has 503 leads.

![Segment your data set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_segment.png)

Then you tell Einstein which records in your segment, or in your whole dataset if you’re not focusing on a segment, to use as examples for building a prediction. These records are your example set. Einstein identifies patterns in data from these records to create predictions for other records. Your example set must include leads who have and haven’t attended a previous event. So you set up your conditions to include only leads that are being worked on. Using working leads rather than new leads makes your example set more likely to include a variety of values for prior event attendance.

![Example set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_example_set.png)

The set of records that Einstein predicts values for is your prediction set. Your prediction set consists of the records in your segment, or dataset if you don’t have a segment, that Einstein provides prediction results (scores) for. The default selection is to score records that aren’t in the example set, which in this case means new leads.

![Default prediction set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_prediction_set_default.png)

As you build a prediction, Data Checker checks if you have enough records in your segment, example set, and prediction set to build a prediction.