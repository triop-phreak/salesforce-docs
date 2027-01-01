---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f263fac9d1ae6357a91e32146061b4aa839be4d19efbce91b61196b137bd4a08
title: Prepare to Build a Voice Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_plan_voice_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_plan_voice_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a9c4c278864fa2cca9693f961ac89d23c00f2651194fee671955fd2fd9dc614
description: Settle a few decisions before you build, including how calls reach your agent, which use cases to start with, and how you handle data and escalation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Prepare to Build a Voice Agent

Settle a few decisions before you build, including how calls reach your agent, which use cases to start with, and how you handle data and escalation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

## Scope, Protocol, and Data Preparation

- **Choose your communication protocol early.** It shapes latency and what caller context your flows can pass to the agent. For the trade-offs, see [Choose Your Communication Protocol](https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_choose_your_protocol.htm&release=264.0.0&type=5 "Set up Agentforce Voice with PSTN, SIP, Dynamic Routing, or Real-Time Streaming. Setup steps depend on the selected protocol.").
- **Prioritize low-complexity use cases.** Start with routine, high-volume calls like FAQs or status checks. Avoid scenarios with high stakes, such as clinical triage, during the initial phases.
- **Audit CRM and Knowledge data.** Agent performance depends on the quality of underlying data. Resolve duplicate records and make sure that knowledge articles are well-structured and current. For the full set of latency levers across the call pipeline, see [Reduce Latency in a Voice Agent](https://help.salesforce.com/s/articleView?id=ai.agent_optimize_voice_latency.htm&release=264.0.0&type=5 "Find and reduce the delays that make callers wait, from connecting the call to running an action, so your voice agent responds quickly and keeps the conversation natural.").
- **Verify capacity.** Make sure your expected peak volumes fit within the default limit of 500 concurrent voice calls per org. For more limits, see [Agentforce Voice Considerations](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_considerations.htm&release=264.0.0&type=5 "When creating, testing, and managing voice-enabled agents consider the supported languages, usage and other limits.").

## Security, Compliance, and Escalation

- **Engage legal early.** Define a voice recording retention policy immediately. If full retention is restricted, negotiate a short window (for example, 24 hours) for troubleshooting.
- **Redact and mask sensitive data.** Use Sensitive Data Rules to mask personally identifiable information (PII) or protected health information (PHI) in transcripts. For PHI, verify that your Salesforce Business Associate Agreement (BAA) covers the entire voice pipeline and turn on Shield Platform Encryption. A BAA is a legal contract under HIPAA.
- **Design fallbacks.** Always configure a fallback queue or voicemail to make sure that callers never reach a dead end. Handle error scenarios to prevent accidental call disconnection. For the fallback queue steps, see [Configure Call Routing and Call Escalation for the Agent](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&release=264.0.0&type=5 "Configure an Omni-Channel flow to transfer inbound calls to the voice-enabled agent. Create an escalation Omni-Channel flow to disconnect the agent and, if supported by your telephony or CCaaS system, transfer the call to a rep. Add the activated escalation flow to the agent.").

## Next Steps

After you decide, see [Instructions That Shape How Your Voice Agent Sounds and Acts](https://help.salesforce.com/s/articleView?id=ai.agent_design_voice_behavior.htm&release=264.0.0&type=5 "A persona sets how your agent sounds. Its instructions set what it says and how it says it. Use these patterns in your agent and subagent instructions so spoken responses feel natural rather than scripted.") to write what your agent says. After your agent is live, see [Update a Live Voice Agent Safely](https://help.salesforce.com/s/articleView?id=ai.agent_live_voice_agent_changes.htm&release=264.0.0&type=5 "Some changes to a live voice agent take effect the moment you deploy them and can break calls in progress. Learn which changes are safe at any time and which need a specific order.") before you change it.