---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aea00611a55775779e345249a8641fb98e4d59a6100d76a011d1fc7dbd78e20e
title: "Experimentation Example: Recommender Comparison"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e695ee7b8d1861a707de59b140f1970b2c45c7b3b1091b07e3e846eb634efb95
description: Experimentation supports various test scenarios. These scenarios can include testing personalized dynamic content, recommender-based content, or agent-based experiences. This experiment tests a rule-based recommender against an objective-based recommender to determine which option performs better.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Experimentation Example: Recommender Comparison

Experimentation supports various test scenarios. These scenarios can include testing personalized dynamic content, recommender-based content, or agent-based experiences. This experiment tests a rule-based recommender against an objective-based recommender to determine which option performs better.

- **[Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5)**  
    Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.
- **[Recommender Comparison Example Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5)**  
    Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.