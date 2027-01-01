---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0a1ba6ca87f0cb92c477804a36ce24cfcb060ee9146e8ef4b4070b629338f0
title: Understand Backup Models Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_backup_models_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_backup_models_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d2159bbdb3ef26cd90478a53dfd435201de5192083c5415457a0c3af55c6200
description: Learn about Backup Model results for your org.
products:
  - Nonprofit
release: "264"
---
# Understand Backup Models Results

Learn about Backup Model results for your org.

Backup Models and Einstein Prediction Builder (EPB) both generate predictive insights based on data in your org. The main difference between the two is that EPB needs a [minimum threshold of records](https://help.salesforce.com/s/articleview?id=sales.custom_ai_prediction_builder_considerations.htm&type=5) to be able to generate predictions. However, the predictive insights from either job can be used to understand the likelihood of constituents becoming a first-time, recurring, or top donors.

The output of Backup Models jobs can be interpreted in the same way as [EPB predictive insights results](https://help.salesforce.com/s/articleView?id=sfdo.efn_epb_predictive_insights_results.htm&release=264.0.0&type=5 "Learn about EPB results for your org."). Predictive insights are displayed on Contact cards for individual constituents. Based on user configuration and consent management settings, the following output can be displayed on Contact cards:

- No results are displayed if the predictive metrics fields are not populated.
- If the Don't Profile field is checked, then a yellow warning icon and a **Don't Profile** badge are displayed on the Predictive Metrics header when predictive metrics are loaded. The Don't Profile field is located on the individual record that the Contact is associated with.