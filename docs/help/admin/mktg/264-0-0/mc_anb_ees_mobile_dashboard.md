---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae219a149f6511491c4cda18d6a59a12aa2a9c50cd254fb29177dc567f5dfef
title: Einstein Engagement Scoring for Mobile Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_ees_mobile_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_ees_mobile_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac2aaab2cd8c7a34696a6eaf96761c4e378a8df61d86c4cafb8f149c33e736a
description: On the mobile dashboard, predicted app engagement groups contacts into four segments based on engagement thresholds. Thresholds are shown beneath each segment.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Scoring for Mobile Dashboard

On the mobile dashboard, predicted app engagement groups contacts into four segments based on engagement thresholds. Thresholds are shown beneath each segment.

The mobile engagement heat map groups contacts into a customer persona based on predicted engagement.

![Predicted mobile engagement heat map organized by persona](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_anb_engagement_prediction_mobile2.png)

Click the Time Comparison option to show Contact Persona changes over time. Use this feature to analyze how your messaging is resonating with your contacts. For example, if your total number of contacts increased by 10,000 since the last period, you can see that your Most Engaged bucket increased by 5,000 and that 70% of your new Most Engaged contacts are coming from your Less Engaged persona bucket. Einstein Engagement Scoring requires at least 7 days of active contact evaluation in each business unit before you can view Persona changes over time.

![Mobile persona time comparison before choosing a persona](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_anb_EES_time_comparison_dashboard_mobile2.png) ![Mobile persona time comparison after selecting a persona](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_anb_EES_time_comparison_dashboard_2_mobile2.png)

- Predicted App Engagement: This prediction is a blended metric that incorporates predicted app sessions, direct opens, inferred open, and time in app to gauge engagement across message and application engagement. You can’t customize the weight of each prediction in the score.
- Predicted App Sessions: How many sessions your audience is expected to generate on average.
- Predicted Direct Opens: How often your audience is expected to tap directly on a push notification to open an app on average
- Predicted Inferred Opens: How often your audience is expected to open the application within 24 hours of receiving, but not directly opening a message. You can’t customize the 24-hour window, but opens that occur later in the window have less weight in the prediction.
- Predicted Time in App: How much time in app your audience is expected to spend on average