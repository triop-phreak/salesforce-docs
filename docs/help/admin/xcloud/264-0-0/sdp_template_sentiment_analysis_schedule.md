---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc527e40cce9d43f6684f143bdb1eb62caaa7191f9c43954860cae4d15ce16ed
title: Schedule the Sentiment Analysis Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_template_sentiment_analysis_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_template_sentiment_analysis_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 400606cb2aaa19567775d3b6e2402ddf197dcfb547415aa6cf1e0f52de08341d
description: The Sentiment Analysis template creates one recipe to perform the data analysis on the specified source object. To update the analysis data, you must schedule the recipe for your app.
products:
  - Cross Cloud
release: "264"
---
# Schedule the Sentiment Analysis Recipe

The Sentiment Analysis template creates one recipe to perform the data analysis on the specified source object. To update the analysis data, you must schedule the recipe for your app.

1. In data manager, click the **Recipes** tab to display the list of recipes.
2. To the right of the recipe that contains the name of your app appended with Sentiment Analysis, Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/actions_button.png), and select **Schedule**.
3. Select the time to run the recipe. You can schedule the data to run by minute, hour, week, or month. For more details, search for and open Schedule a Recipe to Run Automatically.

The recipe now runs at the scheduled day and time that you selected.