---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac29054705708ba71df68190f8c87b6bef42ac187651f4b7964b58a523b65509
title: Swarm Member Contribution Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_swarm_member_contribution_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_swarm_member_contribution_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72bc3792b6177526965bc8c0291264df2b4c4787cc3a6ea213b651e32f081da7
description: When an agentic swarm in Slack closes via the Close Swarm quick action, Swarm Member Contribution Analysis uses Einstein generative AI to read the swarm's Slack conversation. Contribution Analysis then suggests a contribution tier for each swarm member and the rationale for that suggestion. To keep a human in the loop, a reviewer, like a support manager, confirms or changes the tier. Support managers can use the suggested tiers and rationale to recognize and coach the swarm members who resolve cases, without reading every swarm thread.
products:
  - Service Cloud
release: "264"
---
# Swarm Member Contribution Analysis

When an agentic swarm in Slack closes via the Close Swarm quick action, Swarm Member Contribution Analysis uses Einstein generative AI to read the swarm's Slack conversation. Contribution Analysis then suggests a contribution tier for each swarm member and the rationale for that suggestion. To keep a human in the loop, a reviewer, like a support manager, confirms or changes the tier. Support managers can use the suggested tiers and rationale to recognize and coach the swarm members who resolve cases, without reading every swarm thread.

### Required Editions

 
| Available in | Editions |
| --- | --- |
| Lightning Experience | Enterprise, Performance, Unlimited, and Developer editions with Agentic Swarming and Einstein generative AI |

- **[How Contribution Analysis Works](https://help.salesforce.com/s/articleView?id=service.service_how_contribution_analysis_works.htm&release=264.0.0&type=5)**  
    When an agentic swarm closes via the Close Swarm quick action and its status changes to Closed, Contribution Analysis runs asynchronously in the background. Once complete, Contribution Analysis suggests a contribution tier for each swarm member and provides a rationale for the recommendation.
- **[Default Contribution Tiers](https://help.salesforce.com/s/articleView?id=service.service_default_contribution_tiers.htm&release=264.0.0&type=5)**  
    Contribution Analysis comes with three default tiers. Tiers describe the kind of contribution a member made. They aren't scores or rankings. Several members in a swarm can share the same tier.
- **[Example: Contribution Analysis for a Four-Person Swarm](https://help.salesforce.com/s/articleView?id=service.service_example_contribution_analysis_for_a_four_person_swarm.htm&release=264.0.0&type=5)**  
    An agent swarms a case about failed payment syncs and invites three colleagues. A billing engineer reproduces the issue and finds that an expired integration certificate is the root cause. A second agent shares the knowledge article for renewing certificates. A team lead joins the channel and posts "Following along." After the swarm closes, Contribution Analysis suggests these tiers for the participants:
- **[Contribution Analysis Considerations and Limitations](https://help.salesforce.com/s/articleView?id=service.service_contribution_analysis_considerations_and_limitations.htm&release=264.0.0&type=5)**  
    So that you know when Contribution Analysis runs, what it costs, and what it doesn't do, review these considerations and limitations before you turn it on.
- **[Set Up Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_set_up_contribution_analysis.htm&release=264.0.0&type=5)**  
    To enable AI-driven contribution tracking for your swarms, complete the prerequisites and then set up Contribution Analysis. Afterwards, grant your team access to contribution fields and ensure user mappings are established so participants receive proper recognition.
- **[Troubleshoot Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_troubleshoot_contribution_analysis.htm&release=264.0.0&type=5)**  
    Review common issues and resolutions to resolve problems with Swarm Member Contribution Analysis, such as missing tier suggestions, hidden fields, or configuration requirements.

#### See Also

- [_Salesforce Help_: Set Up Agentic Swarming](https://help.salesforce.com/s/articleView?id=service.service_set_up_agentic_swarming.htm&release=264.0.0&type=5 "Agentic Swarming brings AI-powered resolution and a single view of Slack conversations and Salesforce data, giving your teams the ability to fix complex cases with less friction.")
- [_Salesforce Help_: Create and Add the Close Swarm Quick Action](https://help.salesforce.com/s/articleView?id=service.service_create_and_add_close_swarm_quick_action.htm&release=264.0.0&type=5 "Create a quick action for the Close Swarm button that agents click to close a swarm on a given Salesforce object.")