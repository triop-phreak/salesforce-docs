---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35588bc7ef9f71745368c0b6ef23dc8b5168eecfab5d39d3cc82a3b38bd654ff
title: Customize What Information Is Saved to Agent Memory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_agent_memory_custom_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_agent_memory_custom_extraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c4e980e94fb72c6d769f921ae3ae99dfd9d7448ed7b4f6c2c88811841797fd
description: Control what type of information your agents save to memory by defining custom extraction rules. Use the Extract User Memory prompt template type to specify exactly what information your agents should remember and what they should ignore. For example, a corporate travel agent might save both business and vacation preferences by default. With custom extraction, you can enforce specific rules to save only business travel details and ignore personal vacation plans.
products:
  - Cross Cloud
release: "264"
---
# Customize What Information Is Saved to Agent Memory

Control what type of information your agents save to memory by defining custom extraction rules. Use the Extract User Memory prompt template type to specify exactly what information your agents should remember and what they should ignore. For example, a corporate travel agent might save both business and vacation preferences by default. With custom extraction, you can enforce specific rules to save only business travel details and ignore personal vacation plans.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Agentforce.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting in December 2026.

**How:** Create an **Extract User Memory** prompt template with your custom extraction rules, noting the template's API name. Then, in your agent's Agent Script, update the semantic.prompts.curate field to reference your custom template. Test the agent in preview mode and activate the new version when ready.

The new extraction rules apply to all new conversations from that point forward. Existing memories are not affected by extraction rule changes.

#### See Also

- [_Salesforce Help_: Control What Your Agent Saves to Memory](https://help.salesforce.com/s/articleView?id=ai.agent_memory_customize_extraction.htm&language=en_US)