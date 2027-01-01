---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 041017396e6021a9c03733b5da94c748a12a0b3a6f7fd3f5291556b02f72fd0c
title: Agentforce Voice Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e05beb0ed765920bfe42ac925817eaf9d4a437b9bab3c1dfca84a32cfc463f0
description: Voice-enabled agents need distinct design patterns from text-based agents to handle spoken interaction well. Start with the topic that matches what you're doing right now.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Voice Best Practices

Voice-enabled agents need distinct design patterns from text-based agents to handle spoken interaction well. Start with the topic that matches what you're doing right now.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

A great voice agent isn't a text agent with a voice bolted on. Callers can't skim, scroll back, or skip ahead, and silence on a call reads as a dropped connection rather than a pause. That changes how you choose a voice, write instructions, tune performance, and connect the phone channel.

These topics cover Agentforce Voice best practices from the first decisions through updating a live agent. They're ordered by the job you're doing. Read them in order the first time, or jump straight to the one you need. For an overview of the feature, see [Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice.htm&release=264.0.0&type=5 "Agentforce Voice enables Agentforce Service agents to speak and understand voice conversations with customers. It is designed to understand customer intent from spoken input and take actions to resolve customer queries.").

- **Choose how your agent sounds.** [Select the Right Persona for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&release=264.0.0&type=5 "Selecting the right persona for your agent shapes how every call with your customers goes, so it's worth selecting deliberately rather than by first impression.") helps you choose the voice and speaking style that fit your brand and use case.
- **Script what your agent says.** [Instructions That Shape How Your Voice Agent Sounds and Acts](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5 "A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.") shows how to write agent and subagent instructions so spoken responses feel natural, from opening the call to formatting numbers for speech.
- **Make your agent fast.** [Reduce Latency in a Voice Agent](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_voice_latency.htm&release=264.0.0&type=5 "Find and reduce the delays that make callers wait, from connecting the call to running an action, so your voice agent responds quickly and keeps the conversation natural.") shows how to cut both the processing time and the delay callers notice across the whole call.
- **Connect the phone channel.** [Choose Your Communication Protocol](https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_choose_your_protocol.htm&release=264.0.0&type=5 "Set up Agentforce Voice with PSTN, SIP, Dynamic Routing, or Real-Time Streaming. Setup steps depend on the selected protocol.") compares public switched telephone network (PSTN), Session Initiation Protocol (SIP), Dynamic Routing, and Real-Time Streaming so you can choose how calls reach your agent.
- **Decide before you build.** [Prepare to Build a Voice Agent](https://help.salesforce.com/s/articleView?id=ai.agent_plan_voice_agent.htm&release=264.0.0&type=5 "Settle a few decisions before you build, including how calls reach your agent, which use cases to start with, and how you handle data and escalation.") helps you choose your first use cases, prepare CRM and knowledge data, verify capacity, and align legal and compliance.
- **Change a live agent safely.** [Update a Live Voice Agent Safely](https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5 "Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order.") explains which changes take effect at deploy and how to deploy and roll back without breaking calls in progress.
- **Know the limits.** [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5 "When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.") lists supported languages, limits, and billing reference for Agentforce Voice.