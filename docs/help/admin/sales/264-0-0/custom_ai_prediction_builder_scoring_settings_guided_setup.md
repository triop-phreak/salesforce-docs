---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13260afa2dc5ec18b39e5087956fb43978414c9c03bd57a8faa58df1e92e7f52
title: Define Scoring Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_scoring_settings_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_scoring_settings_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf3fced2e1e053a379eca06881c0de3398ca97b94db610d31c16a1589642559
description: When Einstein scores records, these results are stored in a custom field called the score field. You must give the field a new name and API name each time you create a prediction or clone an existing one.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Define Scoring Settings

When Einstein scores records, these results are stored in a custom field called the score field. You must give the field a new name and API name each time you create a prediction or clone an existing one.

You can decide what to name this custom field when you build your prediction.

![Scoring Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_scoring_settings_guided_setup.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note By default, Einstein scores all records that aren’t included in your example set. After you enable a prediction, Einstein checks records hourly and provide new scores for records that changed. Scores on records are updated within 24 hours.

For yes/no predictions, the score is a number from 0 through 100. The higher the number, the more likely the answer to your prediction question is yes. Let’s say that you’re predicting whether a contact attends an event. A contact with a score of 80 is more likely to attend the event than a contact with a score of 58.

![Prediction score on record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_prediction_score.png)

For numeric predictions (Beta), the score indicates the value of the predicted result. For example, if you’re predicting the number of guests at an event, a score of 1743 on an event record is the number of attendees that Einstein predicts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).