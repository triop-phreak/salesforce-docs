---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 897c22d50c03d4d15fd86b6e3abba42eceadbf4a35bbb06a1d0027c93547836e
title: Integrate Agents with Platform Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_platform_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_platform_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4713d4fa386b18d5e36193ce2fb904b4eef676301a92ec108967d0e9f4c0824b
description: Use platform events to connect Agentforce agents to the event-driven integrations and automations that you've built in your org. Agents can publish events to the Salesforce Event Bus, subscribe to events published by Apex, flows, and external systems, and exchange events with other agents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Integrate Agents with Platform Events

Use platform events to connect Agentforce agents to the event-driven integrations and automations that you've built in your org. Agents can publish events to the Salesforce Event Bus, subscribe to events published by Apex, flows, and external systems, and exchange events with other agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Event-driven architectures and the publish-subscribe pattern enable you to build decoupled, asynchronous systems that span multiple services. This architecture can absorb spikes in traffic, process messages in near real time, and take on new capabilities without redesigning existing integrations. When you integrate agents through events, you can avoid scale bottlenecks.

Async features, such as platform events, help you to avoid the object transaction limits that can challenge high-scale use cases.

Think of agents as a natural extension of the eventing flows and Apex in your org. An agent extends the business logic that you define in Apex and flows with the generative and reasoning capabilities of large language models (LLMs).

For more information, see the [Agentforce Developer Guide](https://developer.salesforce.com/docs/ai/agentforce/guide/platform-events.html).

#### See Also

- [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)