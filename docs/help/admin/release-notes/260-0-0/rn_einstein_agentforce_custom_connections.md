---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff07d84c9627d2b01ef704e94ed50e185eedca8a3e36f1f098c2aa54587f16a3
title: Deploy Agentforce to Any Channel with Custom Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_agentforce_custom_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_custom_connections.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1303067010e12153767fb54e757edbc7cd24a78bf2179cf658d4bbb1ac70f96c
description: Deliver engaging and intuitive Agentforce experiences on your unique business channels with secure, metadata-based custom connections. Help your agents structure multimedia responses by defining connection metadata that’s tailored to your channel.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Deploy Agentforce to Any Channel with Custom Connections

Deliver engaging and intuitive Agentforce experiences on your unique business channels with secure, metadata-based custom connections. Help your agents structure multimedia responses by defining connection metadata that’s tailored to your channel.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of May 4, 2026.

**How:** Before you begin, make sure that you can communicate with an agent through the Agent API. Also, create an external client app that integrates your channel with Salesforce.

To create a custom connection, create a package that declares the AiSurface, AiResponseFormat types, GenAiPlannerBundle metadata types. Then define an AiSurface and at least one AiResponseFormat for your channel.

To deploy the custom connection, add it to GenAiPlannerBundle and then deploy the metadata by using the Salesforce CLI. Test your custom connection by starting a session through the Agent API.

#### See Also

- [_Agentforce Developer Guide_: Chat with Agents Using Agent API](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-api.html)
- [_Salesforce Help_: Deploy Your Agent to Channels](https://help.salesforce.com/s/articleView?id=ai.agent_parent_deploy.htm&language=en_US)