---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4dc4b1fad47d1ee72a95c31bc003fcaa392bfabdc2037bbdf3cee085e5e9dd1
title: Agent Memory Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_manage_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8672e5784e81d0ad3c90c7655616355e1eca4bbbd329bedb6ff91b7a63544c62
description: Learn about the requirements, limits, and management options that affect how Agent Memory personalizes your agent conversations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agent Memory Considerations

Learn about the requirements, limits, and management options that affect how Agent Memory personalizes your agent conversations.

- Agent Memory works only with agents that use Agent Script in Agentforce Builder. Legacy agents don't support Agent Memory.
- Each agent can store up to 50 memories for you. You can also store up to 50 user-level memories that all of your agents can use. The limits are separate. When you reach a limit, new memories automatically replace the oldest ones, without notification. Review and manage your memories before you reach a limit to keep the ones that matter to you.
- How you manage memories depends on your agent type and where you chat. In the Agentforce panel in Lightning Experience, Agentforce Employee agent users can use the Memory & Preferences panel. Everywhere else, such as a messaging channel or mobile app, and always for Agentforce Service agents, you manage memories by talking to your agent. See [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").
- When you add a memory in the Memory & Preferences panel, you can enter up to 1,333 characters. If the memory is already in your Stored Memories list, Agentforce keeps only the original, even though a success message appears.
- When you import memories, you can paste up to 66,800 characters, and each memory can be up to 1,333 characters long.
- Your admin can turn off conversational memory for the whole org. Agents then stop creating and using memories, and the Memory & Preferences icon disappears from the Agentforce panel. Existing memories stay saved, but agents don't use them while the setting is off.
- Admins can't view your memories. Only you can.