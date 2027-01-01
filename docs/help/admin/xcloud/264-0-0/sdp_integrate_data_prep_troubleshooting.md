---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8daeea866b30a640464970aa040c6502ee956cd85e483eeac45df3190fdbc01b
title: Data Integration Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_data_prep_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_data_prep_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b814756e157db68c5d0ce19d104ab50a7b9481c5ed2ff45ed0b4692c9a9490f4
description: Use these tips to resolve problems with data integration issues in Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Data Integration Troubleshooting

Use these tips to resolve problems with data integration issues in Salesforce Data Pipelines.

- **[Why am I receiving recipe errors?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_recipe_errors.htm&release=264.0.0&type=5)**  
    These suggestions can help resolve recipe errors in Salesforce Data Pipelines.
- **[Have I exceeded my dataset row limit, and what can I do about it?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_dataset_limits.htm&release=264.0.0&type=5)**  
    All orgs have a dataset row limit. When you exceed this limit or create a recipe that can exceed this limit, you must reduce the number of dataset rows used or increase your limit.
- **[Why can some jobs exceed the output connector limit?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_rolling_24_limits.htm&release=264.0.0&type=5)**  
    Salesforce Data Pipelines always completes output connector jobs even if the result exceeds the rolling 24-hour limit.
- **[Why is my recipe or data sync job running out of time or being killed?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_integration_user_authentication.htm&release=264.0.0&type=5)**  
    A recipe or data sync job can fail because the integration user can’t authenticate.
- **[Why was a recipe unscheduled?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_recipes_unscheduled.htm&release=264.0.0&type=5)**  
    When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.
- **[Why am I receiving a syntax error in the formula node?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_syntax_in_formula_node_error.htm&release=264.0.0&type=5)**  
    You can perform several types of transformations on fields in Data Prep. However, some field API names are unavailable for these transformations.
- **[Why is my scheduled recipe not running as expected?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_event_based_scheduling.htm&release=264.0.0&type=5)**  
    When recipes use scheduling, users can see unexpected results or sometimes no results at all. Here are some common reasons why your recipe might be having issues.
- **[Why is my data sync job failing with “string is too long” errors?](https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_datasync_field_mismatch.htm&release=264.0.0&type=5)**  
    Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.