---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85ec58b63a1385ea466bf8a3fb7802c0b364a7653862227bea2232ab29461d43
title: Control Conversational Memory for AI Agents Across Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_agent_memory_toggle_conversation_memory.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agent_memory_toggle_conversation_memory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec904c04bcda75fbb1266ed7a49ab13244b71ac1bc235d18c4527571110e4820
description: You can now control conversational memory for all AI agents and users across your org with a single setting. When you turn off conversational memory, agents stop creating memories and using existing ones, even if individual agents have memory enabled. Existing memories are preserved but aren't used while the setting is off. The Memory & Preferences icon also disappears from the Agentforce panel. Previously, you turned conversational memory on or off only for individual agents in Agent Script.
products:
  - Cross Cloud
release: "264"
---
# Control Conversational Memory for AI Agents Across Your Org

You can now control conversational memory for all AI agents and users across your org with a single setting. When you turn off conversational memory, agents stop creating memories and using existing ones, even if individual agents have memory enabled. Existing memories are preserved but aren't used while the setting is off. The Memory & Preferences icon also disappears from the Agentforce panel. Previously, you turned conversational memory on or off only for individual agents in Agent Script.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Setup for AI agents is available on the desktop site.

**When:** This change is available in Salesforce orgs upgraded to Winter ’27 starting the week of October 19, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com) for exact dates.

**How:** Conversational memory is enabled by default, so you don't need to take any action to keep it available. To turn it off for your org, from Setup, in the Quick Find box, enter Einstein Generative AI, and then select **Einstein Audit, Analytics, and Monitoring Setup**. Turn off **Enable Conversational Memory for Agentforce**.

#### See Also

- [_Salesforce Help_: Turn Off Conversational Memory for Your Org](https://help.salesforce.com/s/articleView?id=ai.agent_memory_toggle_conversation_memory.htm&type=5&language=en_US)