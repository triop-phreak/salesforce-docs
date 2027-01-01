---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c18749f444be54141695d72232bb6528f1443d2cd6a4f13d7911f217b9078551
title: Customize Call Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_call_routing_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_call_routing_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754a6544f1f341769489ab213e00bc044056c7f23c2f42e88d8fae830b5c2c6a
description: By default, calls are routed to the default Voice Call queue, SCV Basic Queue, using the default routing configuration, Default for Voice. You can customize this behavior such that Omni-Channel routes calls to different queues or to specific reps. Queue-based routing is ideal for simple routing scenarios. Alternatively, create an Omni-Channel flow to define routing rules and dynamically route calls. To set up reps with their own number for direct inbound and outbound calls, assign each rep in your contact center a direct inward dialing (DID) phone number. Finally, to use Salesforce to handle voice call routing alongside other channels, set up Unified Routing with Omni-Channel.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Customize Call Routing

By default, calls are routed to the default Voice Call queue, SCV Basic Queue, using the default routing configuration, Default for Voice. You can customize this behavior such that Omni-Channel routes calls to different queues or to specific reps. Queue-based routing is ideal for simple routing scenarios. Alternatively, create an Omni-Channel flow to define routing rules and dynamically route calls. To set up reps with their own number for direct inbound and outbound calls, assign each rep in your contact center a direct inward dialing (DID) phone number. Finally, to use Salesforce to handle voice call routing alongside other channels, set up Unified Routing with Omni-Channel.

### Required Editions

Unless otherwise stated, these articles apply to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

- **[Understanding Routing for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_understanding_routing.htm&release=264.0.0&type=5)**  
    When you deploy Salesforce Voice with Telephony Providers (formerly Service Cloud Voice) , you can choose from multiple routing strategies to manage how calls are directed to reps. Understanding these options helps you select the best approach for your organization.
- **[Route Calls to Queues](https://help.salesforce.com/s/articleView?id=service.voice_route_queues.htm&release=264.0.0&type=5)**  
    Route voice calls to the appropriate queue using an Omni-Channel routing configuration. Queue-based routing, an alternative to Omni-Channel flows, is ideal for simple routing scenarios.
- **[Route Calls with Omni-Channel Flows](https://help.salesforce.com/s/articleView?id=service.voice_routing_flows.htm&release=264.0.0&type=5)**  
    Dynamically route voice calls to the right rep or queue using an Omni-Channel flow. Build a template-based flow in Flow Builder and assign it to one or more Voice channels.
- **[Route Calls Directly to and from Reps](https://help.salesforce.com/s/articleView?id=service.voice_direct_calling.htm&release=264.0.0&type=5)**  
    Assign each rep in your contact center a direct inward dialing (DID) phone number for inbound and outbound calls using Salesforce Voice (formerly Service Cloud Voice). For example, route inbound sales calls from existing customers directly to their account executives. When account executives make outbound sales calls, their phone number appears as the caller ID. This setup is appropriate for use cases where reps need their own number for direct inbound and outbound calls.
- **[Route Calls with Omni-Channel Unified Routing](https://help.salesforce.com/s/articleView?id=service.voice_omni_unified_routing.htm&release=264.0.0&type=5)**  
    Let Omni-Channel handle end-to-end routing for all contact center channels. If a single system handles all routing assignments, work can be assigned based on a single source of truth for rep capacity.