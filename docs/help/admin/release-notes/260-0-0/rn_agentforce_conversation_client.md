---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3932203e49715232e36cf24676eebfee753d1f9c829e50bc146009f67861d522
title: Embed Agentforce Employee Agent Experiences Across Salesforce and External Web Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_agentforce_conversation_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_conversation_client.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f548f802736cd34bed7f8a89c1431c7d8f2dd0fe4d20150056bfb54a79867baa
description: Build and deploy conversational experiences for employee agents across Salesforce and external web apps. The Agentforce Conversation Client (ACC) suite provides a ready-to-use conversational interface for Salesforce Lightning and custom web applications via the Agentforce Conversation Client Web SDK (Beta). Use the ACC API for programmatic control to seamlessly open, close, and execute specific utterances from outside the conversation client.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Embed Agentforce Employee Agent Experiences Across Salesforce and External Web Apps

Build and deploy conversational experiences for employee agents across Salesforce and external web apps. The Agentforce Conversation Client (ACC) suite provides a ready-to-use conversational interface for Salesforce Lightning and custom web applications via the Agentforce Conversation Client Web SDK (Beta). Use the ACC API for programmatic control to seamlessly open, close, and execute specific utterances from outside the conversation client.

**When:** This feature is available starting April 15, 2026.

**How:** To embed conversational AI interactions into React applications, integrate the ACC package. Because it is built on the Lightning Out platform as a Lightning Web Component Interface (LWCI), you can seamlessly embed it into your host environment and pass custom style properties to match your corporate branding.

To programmatically control the conversational experience from a custom LWC, import the `lightning/accApi` module. Use the `open()`, `close()`, and `execute()` methods to trigger the client, target specific Employee Agents using a `botId` parameter, and execute utterances in the active panel.

#### See Also

- [_Agentforce Developer Guide_: Agentforce Conversation Client Overview](https://developer.salesforce.com/docs/platform/accsdk/overview)