---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1423340d5a257dfc59d45b0957e6a87146cb4005f9dead1c25a5990f3442739
title: Waterfall Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_waterfall_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_waterfall_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f13e34fe6983c89d4c5b5a2f1124ecd00cb729eafe326e832fcb85b230a4e96
description: Prioritize your recommended scenarios from highest to lowest using waterfall predictions in Einstein Recommendations. In a waterfall prediction, Einstein goes down the list of scenarios and returns all available matching items until it reaches the total number of recommendations that you set. Set up a default site data scenario last in your hierarchy to ensure that Einstein fills the total number of recommendations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Waterfall Predictions

Prioritize your recommended scenarios from highest to lowest using waterfall predictions in Einstein Recommendations. In a waterfall prediction, Einstein goes down the list of scenarios and returns all available matching items until it reaches the total number of recommendations that you set. Set up a default site data scenario last in your hierarchy to ensure that Einstein fills the total number of recommendations.

If you choose not to enable waterfall predictions, Einstein returns recommendations only from the first algorithm that provides the total number of recommendations that you set. In this case, you could miss top-priority recommendations if the algorithm doesn’t meet the total number set.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

You set the recommendation number to four items. Because your top priority scenario returns only one recommendation, Einstein moves to the next scenario on the list. It continues down the list until there’s a total of four recommended items.

#### See Also

- [Einstein Recommendation Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_recommendation_scenarios.htm&release=264.0.0&type=5 "These scenarios help you produce Einstein Recommendations for email or the web in Marketing Cloud Engagement.")