---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2532a4d0d2ab1d3323ef39e2e197558c532ccfa1c22fa70fcfb4dd52cc78ea3b
title: Configure the Example Objective-Based Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example_objective_based_recommender_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_objective_based_recommender_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb1ba622d56cd7997d9c3be94e51eb7b5da75f0ac8db9c9af6d229d6a0fdaf99
description: The object-based recommender provides Maximize Revenue recommendations based on increased checkout frequency, increased cart value at checkout, or both.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Example Objective-Based Recommender

The object-based recommender provides Maximize Revenue recommendations based on increased checkout frequency, increased cart value at checkout, or both.

![Screenshot of the ML Driven recommender record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_ml_driven_reco.png)

1. Define the recommender properties and click **Next**.
    
    ![Screenshot of the recommender properties for the machine learning recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_reco_properties_ml_driven.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Data Space | default |
    | Profile Data Graph | RealtimeProfile |
    | Item Data Graph | Products |
    | Recommender Name | Maximize Revenue |
    | Recommender API Name | Maximize\_Revenue |
    | Description | AI-driven recommender |
2. Select **Objective-Based Recommendations** as the recommender type and click **Next**.
3. Select Maximize Revenue as the objective and click **Next**.
4. Define filters to select what items you want the recommender to display.
    
    ![Screenshot of the objective-based recommender filters page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_objective_based_filters.png)
    
       
    | Tab | Condition | Parameter | Example Setting |
    | --- | --- | --- | --- |
    | Include | Condition1 | Item Data Graph Resource | Attributes>Category1 |
    |   |   | Filter Type | Static |
    |   |   | Operator | Is Equal To |
    |   |   | Value | Men |
5. Save your work.

#### See Also

- [Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5 "Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.")
- [Recommender Comparison Example Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5 "Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.")