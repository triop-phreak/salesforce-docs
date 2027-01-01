---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65b0b386c4a4eeecaf918456efa9983c87965c66297edbbe66e0a32cec64f7a
title: Route Experience Cloud Site Conversations to Agentforce Orchestrator with Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_route_experience_cloud_site_conversations_to_agentforce_orchestrator_with_omni_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_route_experience_cloud_site_conversations_to_agentforce_orchestrator_with_omni_channel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ce53654dcd5ce23cc62ac793a217ce9b55c4fda8a2e0a7d79a2beb20ab0e24
description: Use Omni-Channel Messaging Settings to associate your Experience Cloud site with an Agentforce Orchestrator configuration. Connect site conversations to the appropriate AI agents, personalization signals, and backend workflows without custom development.
products:
  - Cross Cloud
release: "262"
---
# Route Experience Cloud Site Conversations to Agentforce Orchestrator with Omni-Channel

Use Omni-Channel Messaging Settings to associate your Experience Cloud site with an Agentforce Orchestrator configuration. Connect site conversations to the appropriate AI agents, personalization signals, and backend workflows without custom development.

**Where:** This feature is available in Lightning Experience in Enterprise and Unlimited editions for an additional cost. To purchase, contact your Salesforce account executive.

- Aura Experience Cloud sites that use Build Your Own Template
- LWR Experience Cloud sites that use Build Your Own Template

**Who:** Available to admins who configure Messaging Settings and Omni-Channel routing.

**Why:** Previously, Messaging Settings supported routing only to Enhanced Bots or Live Agents. You can now select Agentforce Orchestrator as a Messaging Setting type and associate it with a configuration ID created during Orchestrator setup. This configuration connects the site conversation interface to AI agents, personalization signals, and backend services without custom development.

**How:** From Setup, enter Messaging Settings in the Quick Find box and select **Messaging Settings**. Create a new Messaging Setting or edit an existing one and select **Agentforce Orchestrator** as the type.