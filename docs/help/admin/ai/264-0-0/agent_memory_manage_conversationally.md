---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25cc20ffdad78035ff8e9d7f538e39ee2b3de190d2256a3e42a1ed011579997a
title: Manage Your Agent's Memories Conversationally
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_manage_conversationally.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0081e43796101d2ef8ae089ddfcbf7bfe81cd058952ac9160b2d78c2ff0f5755
description: Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Your Agent's Memories Conversationally

Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.

If you chat with an Agentforce Employee agent in the Agentforce panel in Lightning Experience, use the Memory & Preferences panel to manage your memory preference and stored memories instead. See [Manage Your Agent's Memories in Salesforce](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_salesforce.htm&release=264.0.0&type=5 "Control what your Agentforce Employee agents remember about you in the Memory & Preferences panel in Lightning Experience. Review, edit, and delete your memories, and choose which agents can create them."). If you're chatting with the agent elsewhere, such as a messaging channel or mobile app, manage your memories conversationally.

If you chat with an Agentforce Service agent, you always manage your memory preference and stored memories conversationally, with no disclaimer or opt-in step.

Conversational memory management is available when your Salesforce admin adds the User Memory Management subagent to the agent from the asset library in Agentforce Builder. The subagent includes actions to retrieve and manage your stored memories, and to retrieve and update your memory preference. Ask your agent for what you need.

Admins can't view your memories. Only you can.

For example, ask your agent:

- "Remember that I prefer short meeting summaries."
- "Show what you remember about me."
- "Delete what you remember about my shipping preference."
- "Is memory enabled for me?"
- "Turn off memory for this agent."

#### See Also

- [Add a Subagent to Your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&release=264.0.0&type=5 "Add a standard subagent to your agent to start from an example built to handle a common business use case. Or add a custom subagent that you built yourself. When you add a subagent to your agent from the asset library, a copy of the subagent is added to your agent.")