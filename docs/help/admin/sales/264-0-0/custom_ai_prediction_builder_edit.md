---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4163e3b5da347c13dd224f49c9190216c3d04dd60ffbc31aa6c175e8bd1bb822
title: Clone, Edit, or Delete a Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 667ad4934c600ce83338771e5d12590a9f318419aeb8aba45f79fab3abc542c9
description: Einstein Prediction Builder lets you clone an existing prediction to create one with different settings. If you want to change only a few settings, editing is the simpler choice. When you no longer need a prediction, delete it.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Clone, Edit, or Delete a Prediction

Einstein Prediction Builder lets you clone an existing prediction to create one with different settings. If you want to change only a few settings, editing is the simpler choice. When you no longer need a prediction, delete it.

## Clone a Prediction

In comparison to editing, you can make more changes when you clone an existing prediction. For example, you can change the prediction name, object or field to predict, and score field. Because you can't edit predictions that are in enabled or pending status, cloning is the way to go. After you clone, disable the original one if you no longer need it. The disadvantage of cloning is that it creates a new score field to store your prediction scores rather than keeping scores in the same field.

## Edit a Prediction

If you want to change only a few settings, edit your prediction. For example, you can change the segmentation, example set, or included fields of a prediction that’s not enabled or pending. The advantage is that you can use the same score field for saving prediction scores.

## Delete a Prediction

Delete predictions that you don’t plan to use again. For example, when a use case is no longer relevant or an existing prediction is no longer useful for your business. If you're using the Freemium version to explore Einstein Prediction Builder, delete predictions that don’t deliver a good quality prediction model.