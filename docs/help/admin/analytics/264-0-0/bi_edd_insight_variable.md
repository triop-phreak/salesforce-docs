---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2118c49458425a2ede7899cec214f3d168ebd1481a4d9cda6ce12cd3e31c4d7f
title: Explore Insights for a Variable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_insight_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b03243a5f2708a1fb40cb3e33bfbb290bd7d931e63315583d7ea07b3d6fc0f4d
description: Explore how an explanatory variable is related to your model’s goal.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Explore Insights for a Variable

Explore how an explanatory variable is related to your model’s goal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

When you create a model version or open a model, Einstein shows you a list of insights, starting with the most statistically significant ones, which are the primary insights in your model. They are descriptive insights that help you explore, at an overview level, what factors contribute to the outcome. These descriptive insights are similar to what you see in business intelligence (BI), visualization, and reporting products.

This initial, unfiltered list contains insights across all your data. To focus your exploration and delve deeper into insights, select any variable from the Variables panel. It's common to begin with variables that show higher correlations to the outcome.

Keep in mind that correlation is not causation. Correlation merely describes the strength of association between variables, not whether they causally affect each other. It’s up to you to determine whether a correlation indicates anything more than just a statistical link.

1. [Open a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_open.htm&release=264.0.0&type=5 "Open a model to explore relationships in your data.").
2. In the Variables panel, select a variable you want to investigate.
    
    ![Einstein Discovery insight with a variable selected for investigation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_variable.png)
    
    - The insights list shows insights that are associated with the selected variable only.
    - The filter selector shows the variable you're investigating.
        
        ![Filter selector with one variable selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_variable_filter.png)
    - The first insight in the list shows how the selected variable is associated with the outcome. It represents a summary of all values associated with the variable.
        
        ![First insight for the selected variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_variable_first.png)
    - Subsequent insights in the list show how combinations of values and conditions are associated with the outcome.
        
        ![Subsequent insight with a combination of variables and conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_variable_rest.png)
3. Scroll through the list of descriptive insights and examine any that interest you.

- **[Explore a First-Order Insight for a Numeric Variable](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable_numeric.htm&release=264.0.0&type=5)**  
    When you select a numeric explanatory variable, Einstein displays a bar chart with the numeric variable along the horizontal axis.
- **[Explore a First-Order Insight for a Text Variable](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable_category.htm&release=264.0.0&type=5)**  
    When you select a text (categorical) variable, Einstein displays a bar chart with the text variable along the horizontal axis.
- **[Explore a First-Order Insight for a Date Variable](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable_date.htm&release=264.0.0&type=5)**  
    When you select a date variable, Einstein displays a chart with the date variable along the horizontal axis.
- **[Explore a Second-Order Insight](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_variable_second_order.htm&release=264.0.0&type=5)**  
    A second-order insight shows how the combination of two explanatory variables explains variation in the outcome variable. In second-order analysis, the combined impact of both variables together on the outcome is sometimes called the interaction effect.