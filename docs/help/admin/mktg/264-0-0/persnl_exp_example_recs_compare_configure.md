---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f1bd450e71dd5ea1e3d30b3a8373b3f79199dbaba359160adda1b1847c2ddd9
title: Recommender Comparison Example Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example_recs_compare_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e59bfa62b989900d25dae2ab72ac0b21f2cc95c5ada0e5656dcfd7f9a0bca6d
description: Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Recommender Comparison Example Configuration

Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.

1. From the App Launcher, search for and select **Personalization Points**.
2. Locate and open the Cart Page Recs personalization point.
    
    ![Screenshot of the Cart Page Recs personalization point record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_cart_page_recs_pp.png)
3. From the Related tab, in the Experiment section, click **New**.
    
    The New Experiment page opens and shows any inherited personalization point properties that the experiment uses when generating results.
4. Enter an experiment name, and an optional description.
    
    The experiment API name is auto-generated.
    
    ![Screenshot showing the experiment naming page and inherited personalization point properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_exp_name.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Experiment Name | Test Recs on Cart |
    | Experiment API Name | Test\_Recs\_on\_Cart |
    | Description | Test recommendations for different recommender options. |
    | Personalization Point API Name | Cart\_Page\_Recs |
    | Description | Increase revenue at checkout |
    | Personalization Type | Recommendations |
    | Content Schema | Recommendations - Goods Product |
    | Maximum Number of Recommendations | 3 |
    | Source | Personalization App |
    | Authentication Required | Unchecked |
5. Click **Next**
6. Select the primary metric that you want this experiment to test against.
    
    This metric determines which variation wins across all cohorts defined for the experiment. For this experiment, select the **\[product order\] Revenue** from the list.
    
    ![Screenshot showing the selection of the Revenue metric from the Primary Metric menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_exp_primary_metric.png)
    
    For information about configuring the Product Order engagement signal, see [Example: Product Order](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_product_order_engmt.htm&language=en_US). For information about configuring the revenue engagement signal metric for the Product Order engagement signal, see [Example Engagement Signal Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_examples.htm&language=en_US).
7. (Optional) Select any secondary metrics in the Available window and move them to the Selected window.
    
    Secondary metrics are tested along with the primary metric.
8. Click **Next**.
9. Click **Next**again to skip the creation of targeting rules.
    
    Targeting rules let you select only a portion of the population for the experiment, instead of using the full population. In this experiment, we let the entire population participate, to gather more data.
10. Define the experiment’s control cohort.
    
    In this experiment, define the rule-based recommender that you configured as the control cohort and keep the population value at 50%.
11. Specify the introduction text that you want to appear with the recommendations to the control cohort.
    
    In this experiment, we kept the introduction text the same for both experiences.
    
    ![Screenshot showing the configuration of the experiment control cohort with the Top Selling products recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_control_cohort_configure.png)
12. Define a second cohort.
    
    In this experiment, define the objective-based recommender that you configured as the variation cohort and keep the population value at 50%.
13. Specify the introduction text that you want to appear with the recommendations to the variation cohort.
    
    In this experiment, we kept the introduction text the same for both experiences.
    
    ![Screenshot showing the configuration of the experiment variation cohort using the machine learning-driven Maximize Revenue recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_variation_cohort_configure.png)
14. Save your work.

After you save the experiment, it’s automatically placed in a Created state. You can then start the experiment from the Related tab in the personalization point record. See [Manage an Experiment](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_manage.htm&release=264.0.0&type=5 "When you configure and save a personalization experiment and save it, its status is Created. You can start, stop, archive, edit or delete an experiment at any time from the personalization point Related tab.") for details.

#### See Also

- [Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5 "Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.")
- [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.")
- [Example Engagement Signal Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_examples.htm&release=264.0.0&type=5 "Use these examples to create engagement signal metrics. You can use count metrics to define compound engagement signal rate metrics.")