---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3d17b227edf74e3d3564ff332309fdd581b4b681a7297a136a362ab3162261
title: Configure the Example Rule-Based Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example_rule_based_recommender_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_rule_based_recommender_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6542fc89b4cbe31c54702f8178361078ce3aefa74322e095b34d6415a569e5b9
description: The rule-based recommender provides recommendations for top-selling products based on total sales value.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Example Rule-Based Recommender

The rule-based recommender provides recommendations for top-selling products based on total sales value.

![Screenshot of the Top Sellers recommender record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_top_sellers_reco.png)

1. Define the recommender properties and click **Next**.
    
    ![Screenshot of the Top Sellers recommender properties.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_reco_properties_top_sellers.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Data Space | default |
    | Profile Data Graph | RealtimeProfile |
    | Item Data Graph | Products |
    | Recommender Name | Top Selling Products |
    | Recommender API Name | Top\_Selling\_Products |
    | Description | Top selling products |
2. Select **Rule-Based Recommendations** as the recommender type and click **Next**.
3. Define the rule-based recommender configuration and click **Next**.
    
    ![Screenshot of the rule-based recommender configuration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_reco_rule_based_config.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Calculated Insight | TotalSalesValue |
    | Sort Measure | totalsalesvalue |
    | Sort Order | Descending |
4. You can ignore filter configuration for this experiment. Define filters to select what items you want the recommender to display.
    
    Defining filters enables you to select what items you want the recommender to show. In this experiment, we're testing which recommender method resonates better with site visitors by allowing the recommenders to provide recommendations for all items.
5. Save your work.

#### See Also

- [Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5 "Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.")
- [Recommender Comparison Example Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5 "Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.")