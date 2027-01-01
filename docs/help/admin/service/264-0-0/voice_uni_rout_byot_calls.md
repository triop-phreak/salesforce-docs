---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a4b31a828692f1013e3182a76340ff84782cc8b20006392af4cb9762b1c4499
title: Unified Routing for Voice Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_uni_rout_byot_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_uni_rout_byot_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d612a363cdf35203eb6f9a88c21301d9966296787723a6a16ccfa2986cc03e8c
description: Set up unified routing for voice calls.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified Routing for Voice Calls

Set up unified routing for voice calls.

This article applies to:

- Salesforce Voice with Partner Telephony

After configuring unified routing, set up call routing as described in [Route to a Queue](https://help.salesforce.com/s/articleView?id=service.omnichannel_routing.htm&type=5&language=en_US), and [Route Calls to a Queue](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_calls_to_queue.htm&type=5&language=en_US). For ‌routing configurations, the routing model must be Least Active or Most Available. The Routing Model must not be external. You must route to a queue with Least Active or Most Available routing configuration.

1. [Prepare to route to agents](https://help.salesforce.com/s/articleView?id=service.prepare_to_route_to_agents.htm&type=5&language=en_US).
    1. Set up rep statuses and capacity.
    2. Create service resources for reps.
    3. Add reps to the contact center.
    4. Map Salesforce users to telephony provider users.
2. From Setup, enter and select Omni-Channel Settings. Enable Enable Skills-Based and Direct-to-Agent Routing.
3. Follow the steps to [create an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&language=en_US&type=5).
4. Drag the Route Work action onto the canvas.
5. Give the action a label and an API Name and, optionally, a description.
6. Under Set Input Values | Record ID, create and select a [recordId variable](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_recordid.htm&language=en_US&type=5).
7. Under Route To, select Agent.
8. Under Agent, select either of these options.
    1. Select Agent: Specify the rep to route the work item to.
    2. Use Variable: Use a variable to find the appropriate rep. For example, you can determine the preferred rep associated with the customer’s Contact record.
9. Alternatively, to route work to a queue when the preferred rep is unavailable, deselect the Required Agent checkbox. Then, specify the backup queue to route the work item to.![Route work](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_uni_route_calls.png)