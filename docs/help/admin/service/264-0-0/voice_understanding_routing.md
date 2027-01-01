---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a83c973ea0884197ffe1b51c465c450af6c742d8836d1f0a03a9dfb95ca05f3
title: Understanding Routing for Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_understanding_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_understanding_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e4778302e80ac5f2649f0b24d3de054767b627a7a27d8684a34189f08d3c3c4
description: When you deploy Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) , you can choose from multiple routing strategies to manage how calls are directed to reps. Understanding these options helps you select the best approach for your organization.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Understanding Routing for Salesforce Voice

When you deploy Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) , you can choose from multiple routing strategies to manage how calls are directed to reps. Understanding these options helps you select the best approach for your organization.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

Salesforce supports three routing strategies for Salesforce Voice with Telephony Providers:

- Unified Routing: Omni-Channel is the routing engine for voice calls along with all your other service channels. Omni-Channel Unified Routing support varies based on telephony or CCaaS provider. Check with your provider whether they offer this feature.
- External Routing: Omni-Channel delegates routing to a telephony or CCaaS provider system for all work types (voice, messaging, cases). Reps still manage work in Omni-Channel, but the provider system matches work items with reps behind the scenes.
- Blended Routing: Omni-Channel and your telephony provider route work of different types. While Omni-Channel routes certain work types, your telephony or CCaaS provider routes voice calls. This hybrid approach is sometimes called federated routing.

In Omni-Channel Unified routing, when a rep is required for a call, Omni-Channel identifies the destination for the voice call. Omni-Channel’s own routing engine then processes the routing request.

For external routing and blended routing, when a rep is required for a voice call, the telephony provider identifies the right rep and performs the actual routing. Reps still accept work assignments in Omni-Channel.

For detailed comparisons and guidance on choosing the right routing strategy, see the Knowledge Article [Routing Guidance: Choosing the Right Strategy](https://help.salesforce.com/s/articleView?id=004867790&type=1&language=en_US). Regardless of which strategy you choose, Omni-Channel can blend voice calls with work items from other Salesforce channels such as messaging, chat, or cases. This lets you build routing rules across all channels in one place.

Because Voice interfaces to the telephony solution, Omni-Channel provides reps and supervisors with an experience similar to that of a native Salesforce channel, regardless of the routing engine used. For reps, voice calls appear in the Omni-Channel component just like other channel work items. In Command Center for Service, supervisors oversee teams and workloads across channels, including voice. Reports and dashboards reflect work items across all contact center channels.

With Omni-Channel flows, you can do more than route work to the right reps. Flows centralize business rules across your channels and let you orchestrate next steps in the support process. For example, a flow can link contacts, route to a bot, suggest knowledge articles, or screen-pop related records to your reps.

#### See Also

- [Choose Your Routing Strategy](https://help.salesforce.com/s/articleView?id=service.omnichannel_routing_strategies.htm&language=en_US)
- [Route Calls with Omni-Channel Unified Routing](https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing.htm&release=264.0.0&type=5 "Let Omni-Channel handle end-to-end routing for all contact center channels. If a single system handles all routing assignments, work can be assigned based on a single source of truth for rep capacity.")
- [Route Calls to Queues](https://help.salesforce.com/s/articleView?id=service.voice_route_queues.htm&release=264.0.0&type=5 "Route voice calls to the appropriate queue using an Omni-Channel routing configuration. Queue-based routing, an alternative to Omni-Channel flows, is ideal for simple routing scenarios.")
- [Route Calls with Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.voice_routing_flows.htm&release=264.0.0&type=5 "Dynamically route voice calls to the right rep or queue using an Omni-Channel flow. Build a template-based flow in Flow Builder and assign it to one or more Voice channels.")