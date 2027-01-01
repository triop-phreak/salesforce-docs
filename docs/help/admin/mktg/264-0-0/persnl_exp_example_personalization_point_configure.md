---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7102402674c0dcffe53eb4687dd897dbd3398e31ca21fa7e10974da885cd3794
title: Configure the Example Personalization Point
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example_personalization_point_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_personalization_point_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cccabb72c9a97080a0d5aef8a3fef3ed5b030e6ae6b304a03e85e7aceb894171
description: This personalization point is for use on a website cart or checkout page, providing recommendations to site visitors who have added items to their carts.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Example Personalization Point

This personalization point is for use on a website cart or checkout page, providing recommendations to site visitors who have added items to their carts.

![Screenshot of the personalization point record used for the experiment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_personalization_point_details.png)

1. Define the personalization point properties and click **Next**.
    
    ![Screenshot of the personalization point record used for the experiment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_personalization_point_properties.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Data Space | default |
    | Profile Data Graph | Real-Time>profile |
    | Personalization Point Name | Cart Page Recs |
    | Personalization Point API Name | Cart\_Page\_Recs |
    | Description | Increase revenue at checkout |
    | Personalization Type | Recommendations |
    | Content Schema | Recommendations - Goods Product |
    | Maximum Number of Recommendations | 3 |
    | Source | Personalization App |
    | Authentication Required | Unchecked |
2. Save your work.

After creating the cart page recommendation personalization point, you can use it to test personalization experiences on site pages. For example, you can select a personalization point using Web Personalization Manager to base a personalization experience on.

#### See Also

- [Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5 "Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.")
- [Recommender Comparison Example Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5 "Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.")