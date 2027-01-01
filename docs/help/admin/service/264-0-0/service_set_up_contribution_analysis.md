---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946d8a826c0cb126698316cfba526d972bcf29145bb31bfc3e3e9425a392e949
title: Set Up Contribution Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_set_up_contribution_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_set_up_contribution_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7daaf0e20439175ee6660a2ac21fb0c65ac8b099afcb64cee21430ff21cafdd
description: To enable AI-driven contribution tracking for your swarms, complete the prerequisites and then set up Contribution Analysis. Afterwards, grant your team access to contribution fields and ensure user mappings are established so participants receive proper recognition.
products:
  - Service Cloud
release: "264"
---
# Set Up Contribution Analysis

To enable AI-driven contribution tracking for your swarms, complete the prerequisites and then set up Contribution Analysis. Afterwards, grant your team access to contribution fields and ensure user mappings are established so participants receive proper recognition.

### Required Editions

 
| Available in | Editions |
| --- | --- |
| Lightning Experience | Enterprise, Performance, Unlimited, and Developer editions with Agentic Swarming and Einstein generative AI |

- **[Complete the Prerequisites for Contribution Analysis Setup](https://help.salesforce.com/s/articleView?id=service.service_complete_the_prerequisites_for_contribution_analysis_setup.htm&release=264.0.0&type=5)**  
    Before you turn on Swarm Member Contribution Analysis, verify that these prerequisites are completed.
- **[Turn On Swarm Member Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_turn_on_swarm_member_contribution_analysis.htm&release=264.0.0&type=5)**  
    To enable Einstein to suggest a contribution tier for each swarm member when an agentic swarm closes, turn on Contribution Analysis. If you turn on Contribution Analysis and your org doesn't have any tier values yet, Salesforce adds the default contribution tier values: Primary Contributor, Contributor, and Observer. Salesforce doesn’t change existing tier values.
- **[User Access on the Swarm Member Contribution Fields](https://help.salesforce.com/s/articleView?id=service.service_user_access_on_the_swarm_member_contribution_fields.htm&release=264.0.0&type=5)**  
    When you turn on Contribution Analysis, the contribution fields are added to the Swarm Member object, but aren't visible yet. To make them visible to users, set up field-level security using permission sets.
- **[Map Salesforce and Slack Users for Contribution Tracking](https://help.salesforce.com/s/articleView?id=service.service_map_salesforce_and_slack_users_for_contribution_tracking.htm&release=264.0.0&type=5)**  
    To ensure all swarm members are included in Contribution Analysis, map each Salesforce user to their corresponding Slack account. Contribution Analysis matches participants across platforms using this mapping. Any participant without a mapping is automatically skipped during analysis, even if a Swarm Member record exists.
- **[Customize Contribution Tiers and How They Are Applied](https://help.salesforce.com/s/articleView?id=service.service_customize_contribution_tiers_and_how_they_are_applied.htm&release=264.0.0&type=5)**  
    Rename, add, or remove contribution tiers to match how your team recognizes contributions. Then update the Analyze Swarm Contribution prompt template so the AI instructions apply your tiers correctly to contributors.