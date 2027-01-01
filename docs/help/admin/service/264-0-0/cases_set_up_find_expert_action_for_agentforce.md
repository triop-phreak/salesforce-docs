---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246d197e2d92c2fe249efa16a5ef7ec3c7a7467b05e3ec7837a70b8809cab587
title: Set Up the Find Expert Action for Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_set_up_find_expert_action_for_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_set_up_find_expert_action_for_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5caf7e4c1e05d5caa6332bc22ffaefadd2167fa163f0cd2ef7f75042005954ec
description: Enable and configure the Find Expert action to help support reps resolve complex cases.
products:
  - Service Cloud
release: "264"
---
# Set Up the Find Expert Action for Agentforce

Enable and configure the Find Expert action to help support reps resolve complex cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the Agentforce Setup page, activate the Find Expert action.
2. Make sure that the action is configured to analyze the case subject, description, reason, product, and language.
3. Enable Data Cloud integration so the reasoning engine identifies similar historical cases.
4. [Install and Deploy the Service Cloud Data Kit.](https://help.salesforce.com/s/articleView?id=xcloud.pfs_install_data_kit.htm&type=5&language=en_US)
5. Create a search index (create a separate help doc for this). Search Index should be created on default data space.
6. Fine-tune how the reasoning engine prioritizes experts. The standard configuration weights are:
    
    - **Expertise Relevance (60%)**: Based on keyword extraction and profile skills.
    - **Performance History (30%):** Based on historical resolution speed and CSAT.
    - **Availability (10%)**: Based on current workload and online status in Salesforce or Slack.
7. Configure Slack and collaboration tools.
    
    - **Slack Integration**: Enable one-click messaging so support reps can message experts directly with full case context.
    - **Team Configuration**: Make sure that the system is permitted to add experts to the case team for ongoing consultation.

Understand Expert Ranking and Scoring

The Find Expert action uses an intelligent matching system to identify the best human resource for any given issue. The system learns expertise by monitoring outcomes rather than just static profiles.

- **Resolution Patterns**: Agentforce tracks how quickly and effectively a support rep resolves specific types of issues.
- **CSAT Integration**: High customer satisfaction scores for specific case types increase a support rep's Expertise Score for that category.
- **Outcome Comparison**: If Support Rep A resolves an issue in 2 days with a 4.8 CSAT, they are ranked higher for that topic than Support Rep B, who takes 5 days with a 3.2 CSAT.

Beyond performance, the reasoning engine analyzes:

- **Assigned Skills**: Profile skills and endorsements.
- **Historical Ownership**: Users previously assigned to similar cases or added to relevant case teams.