---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c1aaebedcdc0d652c780ab43108a7fb4d87619081ae2beb1ae831c687f4373
title: Create Semantic Models and Define Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f20de5d800811dd390297506fd878d3206d01bbcd102d441f1cdcc51cfc14f11
description: Tableau Semantics within Tableau Next gives you the power to create semantic models and then build metrics upon them. You can also use semantic models to create calculated fields in your visualizations.
products:
  - Tableau Next
release: "264"
---
# Create Semantic Models and Define Metrics

Tableau Semantics within Tableau Next gives you the power to create semantic models and then build metrics upon them. You can also use semantic models to create calculated fields in your visualizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

- **[Semantic Models in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm&release=264.0.0&type=5)**  
    With semantic models, your data becomes unified into a single source of truth, accessible throughout Salesforce. Semantic models provide a way for your data to be interpreted consistently across Salesforce by mapping it to standardized business terms and logic. Semantic models are first-class Salesforce metadata, so they’re available throughout Data 360 to power analytics and data-driven experiences.
- **[About Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&release=264.0.0&type=5)**  
    A metric is a business KPI that you can track over time and use to assess performance or business processes. A metric is derived from one or more measures. You can apply a sentiment to a metric (for example, up is good or bad), aggregation (for example, sum, non-cumulative, average, minimum, maximum), and other business contexts.
- **[Semantic Model AI Optimization (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_model_opt.htm&release=264.0.0&type=5)**  
    Semantic Model AI Optimization (Beta) helps data teams prepare their Semantic Models for use with AI agents such as Concierge: Analytics Q&A. It evaluates a semantic model's quality, identifies inefficiencies, and offers guided resolutions to improve model reliability for AI-powered analytics.
- **[AI-Generated Descriptions in Semantic Models (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_desc_gen.htm&release=264.0.0&type=5)**  
    Quickly draft comprehensive descriptions for semantic data objects by using Einstein. This input is crucial for conversational analytics, giving AI agents the context they need for accurate discovery and insights.
- **[Use Q&A Calibration to Improve Accuracy in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&release=264.0.0&type=5)**  
    When Q&A Calibration is enabled in Tableau Next, analysts and data experts can test and verify questions and answers for Tableau Agent with the Data Analysis subagent, based on the selected analytics agent and its associated semantic model. Through evaluating questions to determine if questions are accurate (verified) or inaccurate, analysts can provide valuable input that your analytics agents can use to respond consistently and accurately to semantically similar questions.
- **[Regression Testing for Verified Queries in Q&A Calibration](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_regression_testing_verified_queries.htm&release=264.0.0&type=5)**  
    Regression testing compares the actual Tableau Agent answer with the expected answer you saved as a verified query. Run the check on one verified query, or run it on a group of verified queries in a test suite. A match stays Verified. A mismatch becomes Regression, and Tableau Agent stops using that verified query as guidance.