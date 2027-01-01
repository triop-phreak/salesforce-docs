---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274b9a90d10309a4f633535c759155470fe5c495a771d37307ffc844066eec4f
title: Extend Agentforce Solutions with Multi-Agent Orchestration (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_multi_agent_orchestrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_multi_agent_orchestrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97d877f432d249456407a3e1d78cbe321f9f1084d0dd34210d846f9a5408a020
description: Extend your agent’s capabilities with Multi-Agent Orchestration for Agentforce. Connect your Agentforce agent with other specialized Agentforce agents in your Salesforce org. Together they collaborate on complex tasks to deliver amazing outcomes for your business.
products:
  - Cross Cloud
release: "264"
---
# Extend Agentforce Solutions with Multi-Agent Orchestration (Generally Available)

Extend your agent’s capabilities with Multi-Agent Orchestration for Agentforce. Connect your Agentforce agent with other specialized Agentforce agents in your Salesforce org. Together they collaborate on complex tasks to deliver amazing outcomes for your business.

**What:** This release introduces new features added since the [beta release](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_multi_orchestrate.htm&release=262&type=5&language=en_US).

- To deliver faster responses in multi-agent solutions, connected agents now communicate directly with users by default. Alternatively, you can have the orchestrator agent synthesize responses and manage all user communications instead.
- With streaming, users now experience continuous progress with increased visibility and reduced wait times for answers.
- An enhanced editor view canvas for connected subagents supports variable mapping and the ability to add inline actions in an After Response section.
- You can escalate to humans from anywhere (orchestrator agent or connected subagent) in a multi-agent journey.
- Use Testing Center enhancements to validate orchestrator delegation with a handoff assertion.
- This release adds new channels: ECv2, WhatsApp, and mobile.
- Agent picker for the Agentforce Employee agent (AEA) lists agents with connected subagents first, then individual agents. Both are sorted by creation date with the oldest first. The list shows only the active version of each agent.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** Multi-Agent Orchestration for Agentforce (Generally Available) features started rolling out the week of August 17, 2026.

**How:** Create an orchestrator agent and connect one or more agents as subagents (see Connect an Agent as a Subagent).

For connected subagents, use the editor view canvas to (1) map variables, and (2) optionally create an After Response section and add inline actions.

![Enhanced canvas for connected subagents.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_multi_orchestrate_agents_canvas.png)

At run time, the user sees continuous progress with reasoning updates.

![Streamed live reasoning updates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_multi_orchestrate_agents_stream.png)

#### See Also

- [Multi-Agent Orchestration](https://help.salesforce.com/s/articleView?id=ai.agent_multi_orch.htm&type=5&language=en_US)