---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12670ce7d302fd13bf8fe231bde5270725021ebc833b689ec700591ee0e856a4
title: Use External Data Vendors with Prospecting Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_agents_prospecting_use_ext_data_vendors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_prospecting_use_ext_data_vendors.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4746b7f8291c6d0b1087c29dd35e8c7081875214bb67c1ef895fd57d0e4e0974
description: Connect Prospecting Agents to your own external data vendor by replacing the standard Prospecting actions with Apex classes or autolaunched flows that preserve the expected inputs, outputs, and response JSON.
products:
  - Cross Cloud
release: "262"
---
# Use External Data Vendors with Prospecting Agents

Connect Prospecting Agents to your own external data vendor by replacing the standard Prospecting actions with Apex classes or autolaunched flows that preserve the expected inputs, outputs, and response JSON.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.

**When:** This change is available starting in early July.

**How: Create** Apex classes with InvocableMethod or autolaunched flows and custom agent actions to replace the standard agent actions Prospecting Agent calls on.

#### See Also

- [_Salesforce Help:_ Use Your Own Data Vendor with Prospecting Agent](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_use_own_data_vendor.htm&language=en_US)
- [_Agentforce Developer Guide:_ Create Custom Actions Using Apex Invocable Method](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-invocablemethod.html)
- [_Salesforce Help:_ Set Up an Autolaunched Flow](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_autolaunched_flow_setup.htm&language=en_US)