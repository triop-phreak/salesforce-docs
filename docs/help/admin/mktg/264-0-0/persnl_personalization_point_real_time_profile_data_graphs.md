---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0af3a0ccd4e0ada34865e095a19ccfe39f17cc827f82fcf71f9d7d276addbe8
title: Real-Time Profile Data Graphs in Personalization Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_real_time_profile_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_real_time_profile_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5a380bd761ce4dbfad79648dcf060ddd64e30c9c9fe49243cf674ba7a34fdf5
description: Use real-time profile data graphs for latency sensitive channels, like web and mobile. Using a real-time profile data graph with a personalization point ensures that Salesforce Personalization has the most up-to-date understanding of individuals, including any in-session behavior, when evaluating decision or experiment eligibility and when making personalized decisions.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Real-Time Profile Data Graphs in Personalization Points

Use real-time profile data graphs for latency sensitive channels, like web and mobile. Using a real-time profile data graph with a personalization point ensures that Salesforce Personalization has the most up-to-date understanding of individuals, including any in-session behavior, when evaluating decision or experiment eligibility and when making personalized decisions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important Personalization points available for selection in the Web Personalization Manager (WPM) are restricted to only display personalization points that are built against a real-time profile data graph.

When Salesforce Personalization receives a request for a personalization point configured using a real-time profile data graph, it performs these steps.

**Salesforce Personalization Pipeline for Real Time Profile Data Graph**

![An image depicting the steps followed by Salesforce Personalization to process a personalization request when a personalization point is configured using a real-time profile data graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_realtime_profile_data.png)

1. The requesting application makes a request (containing personalization point IDs and an individual ID) to Salesforce Personalization’s decisioning API.
2. Salesforce Personalization calls the Data 360 profile API to retrieve the real-time profile.
3. Based on profile data, Salesforce Personalization determines if an individual qualifies for an experiment or decision based on the targeting rules configured.
4. If qualified, Salesforce Personalization executes the decision:
    - Dynamic Content: Returns the text configured for personalization attributes to the page.
    - Recommendations: Calls the recommendation service with the profile data graph and recommender ID to generate a set of recommendations.
5. Personalization returns the decision to the requesting application for rendering.
6. Logs the decision in Data 360.

#### See Also

- [Decisioning API](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-reference.html)