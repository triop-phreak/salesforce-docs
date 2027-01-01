---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e9eaed4034dec36fca355259df57195a5d593dd3d0c1c8fb0cef3951b86df1
title: Customize Contribution Tiers and How They Are Applied
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_customize_contribution_tiers_and_how_they_are_applied.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_customize_contribution_tiers_and_how_they_are_applied.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0934532cb25522bda763327487daa6b7b95f912d50a5180491bf2eaa6c652f2e
description: Rename, add, or remove contribution tiers to match how your team recognizes contributions. Then update the Analyze Swarm Contribution prompt template so the AI instructions apply your tiers correctly to contributors.
products:
  - Service Cloud
release: "264"
---
# Customize Contribution Tiers and How They Are Applied

Rename, add, or remove contribution tiers to match how your team recognizes contributions. Then update the Analyze Swarm Contribution prompt template so the AI instructions apply your tiers correctly to contributors.

The default prompt template instructions describe three levels of involvement: driving the outcome, contributing effort, and participating only. Contribution Analysis matches each of these levels to the closest active tier value. If you use different tiers or your tiers mean something different, update the prompt template so the AI applies your tiers correctly. If the AI applies a tier that isn't active, that member is skipped. If your org has no active tier values, no members are analyzed. Closed swarm members aren’t reanalyzed after you change the tier values or manually change the status of a swarm.

- **[Change the Contribution Tiers](https://help.salesforce.com/s/articleView?id=service.service_change_the_contribution_tiers.htm&release=264.0.0&type=5)**  
    Salesforce provides default contribution tiers. You can change the list of tiers and their labels. The AI-Selected Tier and Confirmed Tier fields share the set of tier picklist values. When you change the tier values for one field, the values change for both fields.
- **[Update the Analyze Swarm Contribution Prompt Template](https://help.salesforce.com/s/articleView?id=service.service_update_the_analyze_swarm_contribution_prompt_template.htm&release=264.0.0&type=5)**  
    Contribution Analysis uses the Analyze Swarm Contribution prompt template. To edit this template, create a new version of the read-only standard version. Update the instructions to use your tier values.