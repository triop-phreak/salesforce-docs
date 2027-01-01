---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd12932df30e45c2646a25bcda02be08b2fa7f0f8ae1296e0708a772eebfe57e
title: Schedule the Sentiment Analysis Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_sentiment_analysis_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_sentiment_analysis_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 748c2d148007d51b371e1be4c7ed8a5ac3988f0c323e015d416d60bdb5b8dc53
description: The Sentiment Analysis template creates one recipe to perform the data analysis on the specified source object. To update the analysis data, you must schedule the recipe for your app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Schedule the Sentiment Analysis Recipe

The Sentiment Analysis template creates one recipe to perform the data analysis on the specified source object. To update the analysis data, you must schedule the recipe for your app.

1. In data manager, click the **Recipes** tab to display the list of recipes.
2. To the right of the recipe that contains the name of your app appended with Sentiment Analysis, Click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/actions_button.png), and select **Schedule**.
3. Select the time to run the recipe. You can schedule the data to run by minute, hour, week, or month. For more details, search for and open Schedule a Recipe to Run Automatically.

The recipe now runs at the scheduled day and time that you selected.