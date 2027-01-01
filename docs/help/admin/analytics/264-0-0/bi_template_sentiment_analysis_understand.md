---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beedda463c8563fba598fc007a04a64a994b3fca4bf1dde4d44f950d7874df6a
title: The Sentiment Analysis Recipe and Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_sentiment_analysis_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_sentiment_analysis_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c4cbe09a4c336bde2f3fdd6b4b7b7a1457ee3a645977ad3eb6a0fcbd71da5cd
description: The Sentiment Analysis template creates a recipe that performs sentiment analysis on the source object field that you selected in the configuration wizard. This recipe outputs a dataset with the analysis results and any additional selected fields.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# The Sentiment Analysis Recipe and Dataset

The Sentiment Analysis template creates a recipe that performs sentiment analysis on the source object field that you selected in the configuration wizard. This recipe outputs a dataset with the analysis results and any additional selected fields.

The recipe applies the detect sentiment transformation to the selected text field and assigns a value of Positive, Neutral, or Negative. For more details, search for and open Detect Sentiment Transformation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Detect Sentiment works on a single dimension column and supports English only. It processes non-English text as English and ignores images, including emoji. If the input value is null or empty string (‘’), the transformation assigns the sentiment as Neutral or with a value of 2.5, depending on the output type. Applying Detect Sentiment on text such as IDs, nouns, addresses, or alphanumeric values can return unexpected results.

The output dataset, SentimentData, contains the sentiment analysis result in the sentiment column, labeled with the field name appended with Sentiment. All additional fields are also present in the output dataset.

You can customize the templated recipe in the recipe editor. If you make changes, it’s recommended that you save it as a new recipe.