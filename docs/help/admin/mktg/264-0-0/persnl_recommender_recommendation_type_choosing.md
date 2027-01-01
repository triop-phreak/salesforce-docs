---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff1365ce1977142140eeec7286394ea7964cce0f7a4d44c5ff9ab4ed1819952e
title: Choosing a Recommendation Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_recommendation_type_choosing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_recommendation_type_choosing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a49b93bb6a59f071144e293d539624b4e1f5772655a9362b04bd6e62bf9c4de
description: The recommendation type defines the method that the recommender uses to provide content. You can choose either objective-based recommendations or rule-based recommendations. Objective-based recommendations use a deep learning model to produce personalized, targeted recommendations for an individual. Rule-based recommendations use business logic to mathematically determine a list of recommendations based on Data 360 calculated insights. For both recommendation types, you can add filters to include or exclude items.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Choosing a Recommendation Type

The recommendation type defines the method that the recommender uses to provide content. You can choose either objective-based recommendations or rule-based recommendations. Objective-based recommendations use a deep learning model to produce personalized, targeted recommendations for an individual. Rule-based recommendations use business logic to mathematically determine a list of recommendations based on Data 360 calculated insights. For both recommendation types, you can add filters to include or exclude items.

 
| Objective-Based Recommendations | Rule-Based Recommendations |
| --- | --- |
| Uses deep learning algorithms on activity and behavioral data associated with a unique individual to provide personalized experiences. | Relies on calculated insights from the item data graph to rank and sort recommendable content. |
| Uses deep learning to predict which recommendations to present to an individual to best achieve the selected business goal. | Generates recommendations based on mathematical calculations associated with specific profile attributes (like sales or views) or item attributes (like price, brand, or publish date). |
| Eligible individuals receive their own, unique set of recommendations based on what the algorithm determines to accomplish the selected business objective. | Eligible individuals receive recommendations based on attributes included in the selected calculated insight. |