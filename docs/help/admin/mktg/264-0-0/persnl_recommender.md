---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a80ef830820ccf3518049545c4a9925b37a0621c131d6d44fb2a3b6f9403f819
title: Creating and Training Salesforce Personalization Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04cdcbdefa80a1ec4f0ba3879d90d09efd5fd6637e92bae12ff1f265c676f7a4
description: Salesforce Personalization in Marketing Cloud Next generates multichannel, focused, and individualized recommendations based off of deep, digital, and offline behavioral and business context data. To create personalized recommendations, you configure a recommender and train it using Data 360 data graphs that you select.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Creating and Training Salesforce Personalization Recommenders

Salesforce Personalization in Marketing Cloud Next generates multichannel, focused, and individualized recommendations based off of deep, digital, and offline behavioral and business context data. To create personalized recommendations, you configure a recommender and train it using Data 360 data graphs that you select.

- **[Choosing a Recommendation Type](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_recommendation_type_choosing.htm&release=264.0.0&type=5)**  
    The recommendation type defines the method that the recommender uses to provide content. You can choose either objective-based recommendations or rule-based recommendations. Objective-based recommendations use a deep learning model to produce personalized, targeted recommendations for an individual. Rule-based recommendations use business logic to mathematically determine a list of recommendations based on Data 360 calculated insights. For both recommendation types, you can add filters to include or exclude items.
- **[How Recommendation Models Work](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_machine_learning_for_objective_based_recommenders.htm&release=264.0.0&type=5)**  
    Objective-Based Recommenders use the Deep Learning for Personalized Recommendations (DLPR) model to deliver personalized recommendations that align with your business goals. DLPR powers every recommender.
- **[Configure a Recommender](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_recommender_configure.htm&release=264.0.0&type=5)**  
    A recommender presents personalized recommendations to visitors based on the recommendation type and criteria that you select.
- **[Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters.htm&release=264.0.0&type=5)**  
    Use Recommendation Filters to control which items the recommender suggests to your customers.
- **[Simulate a Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_simulate_recommender.htm&release=264.0.0&type=5)**  
    Preview the recommendations in Guided Setup before you save a recommender or for a trained existing recommender. Select a sample recipient to see which items the recommender returns based on your current configuration.
- **[Co-Bought Recommender with Multiple Dimension Filters Configuration Example](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure_multiple_dimension_example.htm&release=264.0.0&type=5)**  
    Use calculated insights and the power of filters to configure a recommender to generate a list of products that have frequently been purchased together.
- **[Training a Personalization Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_recommender_training_track_status.htm&release=264.0.0&type=5)**  
    After you create a personalization recommender, it starts training on all profile and engagement attributes enabled in the recommender's profile data graph. Track the training progress on the recommender record.
- **[Set Up a Fallback Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_set_up_fallback_Recmdr.htm&release=264.0.0&type=5)**  
    Select a fallback recommender to use when your recommender doesn’t return sufficient recommendation items. If restrictive filters or insufficient data prevent a recommender from returning sufficient items, Salesforce Personalization uses the fallback recommender to fill the remaining slots.