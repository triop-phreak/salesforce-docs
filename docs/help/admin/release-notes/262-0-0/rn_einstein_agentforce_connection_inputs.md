---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f070ac27f4064ecf526117b47f6e7a767a95d4af059ca105982327d4bf2dfc
title: Build Agents Faster and Ensure Consistency with Connection Inputs for Marketing Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_agentforce_connection_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_connection_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5035f2c67b34571011d60cc4a4ca0c4b239d95f176a760fa7c158ffdc8d20aee
description: Reduce setup time and keep experiences on-brand with the new signature and disclosure inputs for the Marketing Email connection. By default, connection inputs and their settings are shared across all agents that have the connection. When you customize a specific agent’s connection inputs, it doesn’t impact other agents that use the connection. Similar to variables, you can use connection inputs throughout your agent’s reasoning and interactions. Input values can’t be changed during a conversation.
products:
  - Cross Cloud
release: "262"
---
# Build Agents Faster and Ensure Consistency with Connection Inputs for Marketing Email

Reduce setup time and keep experiences on-brand with the new signature and disclosure inputs for the Marketing Email connection. By default, connection inputs and their settings are shared across all agents that have the connection. When you customize a specific agent’s connection inputs, it doesn’t impact other agents that use the connection. Similar to variables, you can use connection inputs throughout your agent’s reasoning and interactions. Input values can’t be changed during a conversation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Unified Messaging is available only in Enterprise and Unlimited editions with Marketing Cloud Next Advanced Edition.

**When:** This change is available starting the week of June 15, 2026.

**How:** Before you get started, turn on Agentforce and set up a Unified Messaging email channel.

In the new Agentforce Builder, open an Agentforce Service agent and add the Marketing Email connection to it. On the Explorer panel, select **Routing** under Marketing Email. On the Routing page, you see the emailSignature and emailDisclosure connection inputs. To customize an input’s settings, click its name.

#### See Also

- [_Salesforce Help_: Manage Connection Inputs](https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up_inputs.htm&language=en_US)
- [_Salesforce Help_: Standard Agent Connection Reference](https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&language=en_US)