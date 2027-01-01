---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a324c6841201e0c402ce3b6302f689a16cddc22616886ef975fd569a84ce66e0
title: Change the Model Evaluation Order in a Prediction Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428612cb312b38a457cfffe9eb41ee1a03fc6c65b6715d405b6c4f4823d92770
description: You can change the order in which models are evaluated in a prediction definition.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Change the Model Evaluation Order in a Prediction Definition

You can change the order in which models are evaluated in a prediction definition.

When a record is modified and saved in a Salesforce object, Einstein checks the filter conditions in each model, starting with first model in this list. When Einstein finds a filter that matches the record, it applies that model to the record and stops looking at subsequent models. Only the first filter that matches the model is applied.

To change to evaluation order of the models in the prediction definition, select numbers in the **Rank** column.