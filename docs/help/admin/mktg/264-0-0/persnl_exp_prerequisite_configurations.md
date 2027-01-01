---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1524d4d6b06fe368b4c72adec178ff3986d3a347a156690bb83868e01354cff1
title: Experiment Prerequisite Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_prerequisite_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 755948403faa428b9d73e693b5fb189a757c02bde6dbb2c100df1275976bfa60
description: Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Experiment Prerequisite Configurations

Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.

- **[Configure the Example Rule-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_rule_based_recommender_configure.htm&release=264.0.0&type=5)**  
    The rule-based recommender provides recommendations for top-selling products based on total sales value.
- **[Configure the Example Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_objective_based_recommender_configure.htm&release=264.0.0&type=5)**  
    The object-based recommender provides Maximize Revenue recommendations based on increased checkout frequency, increased cart value at checkout, or both.
- **[Configure the Example Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_response_template_configure.htm&release=264.0.0&type=5)**  
    The content schema (previously called the response template) defines the configuration options marketers can use to build a personalization decision. The content schema also makes sure that all personalization point decision responses return data in the same format. For this example, the personalization point requires a content schema that uses a recommendations personalization type.
- **[Configure the Example Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_personalization_point_configure.htm&release=264.0.0&type=5)**  
    This personalization point is for use on a website cart or checkout page, providing recommendations to site visitors who have added items to their carts.