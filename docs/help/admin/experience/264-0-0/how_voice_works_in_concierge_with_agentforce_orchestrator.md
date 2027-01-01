---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b91d45b6ff085f8edf72986c85a19e3d00006e5d8e7461f994887c83b57aefa2
title: How Voice Works in Concierge with Agentforce Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/how_voice_works_in_concierge_with_agentforce_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.how_voice_works_in_concierge_with_agentforce_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d9e34438b266680582bbb07bfdc34e8059a0fa684112b90309a5978a6f11663
description: Your customers can speak with Concierge on channels routed through Agentforce Orchestrator, switching between text and voice in one session.
products:
  - Experiences
release: "264"
---
# How Voice Works in Concierge with Agentforce Orchestrator

Your customers can speak with Concierge on channels routed through Agentforce Orchestrator, switching between text and voice in one session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations and the Agentforce for Service add-on and the Agentforce Voice add-on, or <strong>Agentforce 1 Editions</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Voice through Agentforce Orchestrator is available on Concierge Chat (the Concierge chat component). Concierge Prompt Bar isn't supported in this release.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Verify Agentforce 1 Edition feature availability with your account executive.</td></tr></tbody></table>

## How a Voice Conversation Flows

Agentforce Orchestrator coordinates a Concierge conversation and routes each customer message to the right specialist agent. On channels where voice mode is turned on, Agentforce Orchestrator advertises voice as a supported mode to the Concierge client, and the Concierge interface shows a microphone next to the message field.

When a customer taps the microphone, Concierge sets up a live audio session with the Agentforce voice service. The customer speaks, and the agent responds in voice. Agentforce Orchestrator continues to coordinate the conversation on the control side, while audio flows directly between the customer's browser and the voice service, so the conversation stays responsive.

While the customer is in voice mode, every spoken turn is transcribed and saved into the same conversation as a message, tagged as voice. The transcript is part of the shared conversation history that the agent reads on later turns, so conversation context carries across typing and speaking. A conversation that starts in text, moves to voice, and returns to text stays as a single ordered history. The agent doesn't repeat itself or lose the thread after a modality switch.

When the customer switches back to text, Concierge tears down the voice session on its own. The conversation continues in the same thread, in text, with the full history preserved.

## Primary Agent for Voice

Agentforce Orchestrator can route a text conversation to several specialist agents, but a voice session is handled by one agent at a time. When you set up the orchestrator, select one of your configured agents as the primary agent for voice. That agent handles every voice interaction for this orchestrator.

Because the primary agent answers every voice question on its own, configure it with the full set of topics and tools that your voice callers rely on, across the subject areas that other specialist agents cover in text mode. If a voice caller asks about something the primary agent isn't configured for, the orchestrator can't hand the call off to a different specialist mid-call, and the question isn't answered.

Review the primary agent whenever you add a new specialist agent to the orchestrator, so that the primary agent keeps the full voice-caller use case covered.

If you don't select a primary agent, voice isn't available on this Concierge experience, even when voice mode is turned on for the messaging channel.

## When Your Customers See the Microphone

The microphone appears in the Concierge interface only when all of these conditions are met.

- Voice mode is turned on for the messaging channel that Concierge is deployed to.
- A primary agent for voice is selected on the Agentforce Orchestrator setup page.
- The customer is on Concierge Chat (not Concierge Prompt Bar).

If any one of these is off, the microphone doesn't appear and the conversation stays in text, even when the other conditions are met. Concierge doesn't show a microphone that leads to a voice session the service can't complete.

## Voice Transcripts in Conversation History

Voice turns are saved into the same conversation as text turns, in the order they happened. The entry for a spoken turn is tagged as voice, so you can tell voice turns from text turns in the transcript. Reporting, review, and retention policies that your org already applies to Concierge conversations also apply to voice turns, because voice turns use the same conversation entry type.

Spoken audio isn't recorded. The transcript is the only representation of a voice turn in the conversation history.

## Billing for Concierge Voice

Voice sessions in Concierge are un-metered for authenticated users on the Agentforce self-service surface. For unauthenticated guest users, the un-metered treatment applies only when your org has the AgentforceSelfServiceResolution org permission turned on. If the org permission is off, voice conversations with guest users are billed on the standard voice-minute meter.

Confirm the exact billing treatment for your org with your Salesforce account executive before turning voice on for guest traffic.

## Limitations

- Only one primary agent handles voice: In a multi-agent orchestrator, the agent that you select as the primary voice agent answers every voice question. Configure that agent with all topics and tools that your voice callers rely on. The orchestrator can't hand a voice call off to a different specialist agent mid-call.
- Voice recording isn't available: Even when voice recording is turned on in your messaging channel settings, voice conversations routed through Agentforce Orchestrator aren't recorded. The transcripts of the spoken turns are still saved in the conversation history.
- Concierge Prompt Bar isn't supported: Voice through Agentforce Orchestrator is available on Concierge Chat only.
- Only Agentforce Voice is supported: Voice through Agentforce Orchestrator uses the Agentforce real-time web voice path. Other voice entry points, such as Service Cloud Voice telephony, aren't in scope for this feature.
- No separate voice history store: Voice turns are saved into the same conversation history as text, so the admin tools you use for text transcripts are the same tools you use to review voice transcripts.

- **[Set Up Voice for Concierge with Agentforce Orchestrator](https://help.salesforce.com/s/articleView?id=experience.set_up_voice_for_concierge_with_agentforce_orchestrator.htm&release=264.0.0&type=5)**  
    To let your customers speak with Concierge on a multi-agent orchestrator, select a primary agent for voice and turn on voice mode on the channel.