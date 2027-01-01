---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6563019f8bfb0ee5c9949099e36db0ba24ef64f0787c28b40fac3d90d1b1b95a
title: Explore Data Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5267f23246139bdc41752ea74f8b1c073c1029513b3f9e0df253f3ac2c4d3b5f
description: You can explore insights for any model to which you have access. An insight is a statistically significant finding in your data. When you create a model version, Einstein Discovery analyzes the data in your dataset and generates insights based on its analysis. Insights provide a starting point for you to investigate the relationships among your model’s explanatory variables and its goal.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Explore Data Insights

You can explore insights for any model to which you have access. An insight is a statistically significant finding in your data. When you create a model version, Einstein Discovery analyzes the data in your dataset and generates insights based on its analysis. Insights provide a starting point for you to investigate the relationships among your model’s explanatory variables and its goal.

- **[Navigate Data Insights](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_navigate.htm&release=264.0.0&type=5)**  
    Learn about the data insights interface and how to interact with it.
- **[Explore Insights for a Variable](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable.htm&release=264.0.0&type=5)**  
    Explore how an explanatory variable is related to your model’s goal.
- **[Compare Subgroups with the Global Average](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_compare_value_global.htm&release=264.0.0&type=5)**  
    Explore how a subgroup (category or bucket) relates to a variable’s global average. Isolating a subgroup helps you better understand how it relates to the model’s goal.
- **[Explore Why a Value Does Better or Worse Than Average](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_why_average.htm&release=264.0.0&type=5)**  
    Learn why a category or bucket does better or worse than the global average.
- **[Compare Subgroups](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_compare_value_value.htm&release=264.0.0&type=5)**  
    Compare subgroups (categories or buckets) to learn how they relate to your model’s goal. For example, you can compare the sales performance between two different territories (such as “North America” and “Europe”). Einstein Discovery displays a waterfall chart to help you visualize the comparison between territories. Comparative insights help you determine whether the patterns you focus on are real and not accidents of the data.
- **[Explore Predictions and Improvements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_prediction.htm&release=264.0.0&type=5)**  
    Explore predicted outcomes and suggested ways to improve those predicted outcomes. Perform interactive, “what if” analyses and change feature selections to see prediction scores, top prediction factors, and top improvements to enhance prediction scores.
- **[Explore Insights for Multiclass Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_multiclass.htm&release=264.0.0&type=5)**  
    Learn what Einstein Discovery insights can tell you about your multiclass classification solution.
- **[Explore Bias in Multiclass Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_multiclass_bias.htm&release=264.0.0&type=5)**  
    Bias detection in multiclass models alerts you of the presence of bias so you can mitigate its distorting effects in your analysis.
- **[Explore Predictions for Multiclass Outcomes](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_prediction_multiclass.htm&release=264.0.0&type=5)**  
    Explore predicted outcomes for multiclass models. Perform interactive, “what if” analyses and change feature selections to see the winning prediction, ranked list of outcomes by probability, model accuracy, and top prediction factors.
- **[Bookmark an Insight in a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_insight_pin.htm&release=264.0.0&type=5)**  
    Bookmarking an insight allows you to export it to a Quip document. It also makes it easier to quickly find it in the Insights List when the Bookmark filter on the toolbar is disabled.
- **[Get Descriptive and Diagnostic Insights Programmatically](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_api.htm&release=264.0.0&type=5)**  
    Use Einstein Discovery's Insights API to embed insights from your model into any website, application, or dashboard. Insights contain values that quantify the impact on the selected model goal, along with narrative descriptions of those values. With the Insights API, client applications can obtain a summary of the top positive and negative insights, query insight details further, and then apply their own narratives to the insight values. You can also query insights by insight type (descriptive or diagnostic).