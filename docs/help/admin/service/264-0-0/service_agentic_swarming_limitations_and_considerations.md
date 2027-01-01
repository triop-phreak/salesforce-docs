---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9203dc85c4f6780150e36dfacf61cc3590802b6c309063f298f849ffc0b3c2d
title: Agentic Swarming Limitations and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_agentic_swarming_limitations_and_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_agentic_swarming_limitations_and_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33705f4909521ecec6031a2e495de202a940950b0471a1ba2f4654356e52926d
description: Understand the considerations and limitations of the Agentic Swarming feature.
products:
  - Service Cloud
release: "264"
---
# Agentic Swarming Limitations and Considerations

Understand the considerations and limitations of the Agentic Swarming feature.

## Limitations:

- Agentic Swarming doesn’t support running multiple swarms on the same record concurrently. As a workaround, you can run sequential swarms on the same record.
- We recommend not using Service Cloud for Slack App slash commands with Agentic Swarming.
- We recommend using a single conversation component (Salesforce or Slack) to address swarm members.

## Considerations:

- The user who reopens a swarm doesn’t automatically become a member of that swarm. Users added to swarm channels who don't become a member of the swarm get tracked and categorized accordingly.
- Using the Begin Swarm Slack slash command (/service-swarm-start) creates a swarm using the previous version of Swarming, even after you upgrade to Agentic Swarming.
- A swarm member commenting on the Slack record channel adds them to the swarm automatically. You don’t need to run the [Add Members To Swarm flow](https://help.salesforce.com/s/articleView?id=service.add_members_swarm.htm&type=5&language=en_US) to add swarm members.
- Seamless authentication between Salesforce and Slack normally creates a [platform integration user (PIU)](https://help.salesforce.com/s/articleView?id=xcloud.security_platform_integration_user.htm&type=5&language=en_US) with the correct permissions. Slack calls Salesforce as the integration user to fetch record details when a flow creates a record channel. When upgrading to Agentic Swarming from a previous version of swarming, this platform integration user can desync, causing issues. Disconnecting, then reconnecting, the Salesforce and Slack connection resyncs this platform integration user and resolves the issue.
- When you upgrade to Agentic Swarming, any cloned flows in use from previous swarming versions won’t be used. After upgrading, you’ll have to clone new versions of those swarming flows and activate them.
- To archive incident record channels automatically, set the incident status to **Closed** and enter an end time for the incident.