---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8809b7f198584021fd013db2a6e2e6b30e184a29dfece890644a05cbee02af6a
title: Set Up Agentic Swarming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_set_up_agentic_swarming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_set_up_agentic_swarming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d612d03bee00a999b2057593492be978bfe77ea30c9a8b2657b4e4019fa28a
description: Agentic Swarming brings AI-powered resolution and a single view of Slack conversations and Salesforce data, giving your teams the ability to fix complex cases with less friction.
products:
  - Service Cloud
release: "264"
---
# Set Up Agentic Swarming

Agentic Swarming brings AI-powered resolution and a single view of Slack conversations and Salesforce data, giving your teams the ability to fix complex cases with less friction.

Agentic Swarming requires a Salesforce / Slack connection. [Connect Salesforce and Slack](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_setup.htm&language=en_US) before beginning.

To use Agentic Swarming, first [Set Up and Manage Salesforce Channels](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US) in your org, then enable the Salesforce object you swarm on, for example Case, Account, or Opportunity.

You need to assign the**Slack Service User** permission set to all users who will initiate swarms. Team members who meet the following conditions can join a swarm in Slack:

- The swarm member must be a Salesforce user.
- The swarm member must belong to the same workspace as the swarm requester.

1. Go to Setup > Swarming. In the **Select A Collaboration Tool** section, select Slack from the dropdown.
2. Enable the **Use Agentic Swarming in Slack** toggle to switch to Agentic Swarming.
    
    ![Use Agentic Swarming in Slack toggle set to inactive in Swarming setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_agentic_swarming_toggle.png)

Newly created swarms are now created in Salesforce using flows, and the swarm conversation takes place in Slack. Any previously existing swarms are unaffected by moving to Agentic Swarming; you can continue to work on them as you create new swarms in Slack.

- **[Create and Add the New Swarm Quick Action](https://help.salesforce.com/s/articleView?id=service.service_create_and_add_new_swarm_quick_action.htm&release=264.0.0&type=5)**  
    Create a quick action for the New Swarm button that agents click to initiate a swarm on a given Salesforce object.
- **[Create and Add the Close Swarm Quick Action](https://help.salesforce.com/s/articleView?id=service.service_create_and_add_close_swarm_quick_action.htm&release=264.0.0&type=5)**  
    Create a quick action for the Close Swarm button that agents click to close a swarm on a given Salesforce object.
- **[Swarm Member Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_swarm_member_contribution_analysis.htm&release=264.0.0&type=5)**  
    When an agentic swarm in Slack closes via the Close Swarm quick action, Swarm Member Contribution Analysis uses Einstein generative AI to read the swarm's Slack conversation. Contribution Analysis then suggests a contribution tier for each swarm member and the rationale for that suggestion. To keep a human in the loop, a reviewer, like a support manager, confirms or changes the tier. Support managers can use the suggested tiers and rationale to recognize and coach the swarm members who resolve cases, without reading every swarm thread.
- **[Agentic Swarming Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.service_agentic_swarming_limitations_and_considerations.htm&release=264.0.0&type=5)**  
    Understand the considerations and limitations of the Agentic Swarming feature.

#### See Also

- [_Salesforce Help_: Agentic Swarming Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.service_agentic_swarming_limitations_and_considerations.htm&release=264.0.0&type=5 "Understand the considerations and limitations of the Agentic Swarming feature.")