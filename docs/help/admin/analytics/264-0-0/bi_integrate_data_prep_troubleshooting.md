---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9b3d73bbaf03a10207842f48d8614971dd4f9c07dba32f2d2e606513a1a236d
title: Data Integration Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6689feefca76fee266a57cc68896d926f1316072c001ad768af2693ceb547530
description: Use these tips to resolve problems with data integration issues in CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Integration Troubleshooting

Use these tips to resolve problems with data integration issues in CRM Analytics.

- **[Why am I receiving recipe errors?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_recipe_errors.htm&release=264.0.0&type=5)**  
    These suggestions can help resolve recipe errors in CRM Analytics.
- **[Why are my data sync and recipe runs getting canceled?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_cascade.htm&release=264.0.0&type=5)**  
    Tightly scheduled recipe or data sync jobs can result in canceled data sync and recipe runs because too many runs are queued. You can usually avoid this situation by extending the time between a recipe’s or data sync’s scheduled runs.
- **[Have I exceeded my dataset row limit, and what can I do about it?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_dataset_limits.htm&release=264.0.0&type=5)**  
    All orgs have a dataset row limit. When you exceed this limit or create a recipe that can exceed this limit, you must reduce the number of dataset rows used or increase your limit.
- **[Why can some jobs exceed the output connector limit?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_rolling_24_limits.htm&release=264.0.0&type=5)**  
    CRM Analytics always completes output connector jobs even if the result exceeds the rolling 24-hour limit.
- **[Why is my recipe or data sync job running out of time or being killed?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_integration_user_authentication.htm&release=264.0.0&type=5)**  
    A recipe or data sync job can fail because the integration user can’t authenticate.
- **[Why was a recipe unscheduled?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_recipes_unscheduled.htm&release=264.0.0&type=5)**  
    When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.
- **[Why am I receiving a syntax error in the formula node?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_syntax_in_formula_node_error.htm&release=264.0.0&type=5)**  
    You can perform several types of transformations on fields in Data Prep. However, some field API names are unavailable for these transformations.
- **[Why is my scheduled recipe not running as expected?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_event_based_scheduling.htm&release=264.0.0&type=5)**  
    When recipes use scheduling, users can see unexpected results or sometimes no results at all. Here are some common reasons why your recipe might be having issues.
- **[Why does my dataflow run after a data sync failure?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_dataflow_runs_after_failure.htm&release=264.0.0&type=5)**  
    When a data sync job fails for an object that is used by a downstream dataflow, the system is designed so that the dataflow execution is deferred until the failed object is successfully reprocessed. This behavior ensures that dataflows work with up-to-date and complete data, and is consistent in the vast majority of cases.
- **[Why is my data sync job failing with “string is too long” errors?](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_datasync_field_mismatch.htm&release=264.0.0&type=5)**  
    Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.