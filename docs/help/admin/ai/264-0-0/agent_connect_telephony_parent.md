---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc9d5515a665761ad277835d7d06c7fe83720b120646fd308fb1c8c2f0aff4a4
title: Connect a Service Agent to Partner Telephony
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_connect_telephony_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d54ed293af8cb1c5834e7134d9783673baca6c91d52e98335a1899e8425990
description: Route voice conversations to your Agentforce Service agents. Learn how to create a telephony connection to your partner telephony system, configure voice mode settings, and route calls to your agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect a Service Agent to Partner Telephony

Route voice conversations to your Agentforce Service agents. Learn how to create a telephony connection to your partner telephony system, configure voice mode settings, and route calls to your agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

Watch this video for a demonstration of how to route voice conversations to an Agentforce Service agent.

This flow chart summarizes the setup steps.![Flow chart that shows the Agentforce Voice setup steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_voice_setup_flowchart.png)

## Roles of Agentforce Voice and Salesforce Voice with Telephony Providers

Agentforce Voice is the conversational AI capability built into Agentforce. Agentforce Voice processes voice interactions, understanding the customer intent and generating spoken responses.

[Salesforce Voice with Telephony Providers](https://help.salesforce.com/s/articleView?id=service.voice_about.htm&type=5&language=en_US) integrates third-party telephony systems, such as Amazon Connect, Genesys, and CCaaS systems, with Salesforce. To use Agentforce Voice, at minimum, Voice with Telephony Providers must be turned on–a complete setup isn’t required. For example, if you are using CCaaS, you just need to turn on Voice with Telephony Providers. Although, with a complete Voice with Telephony Providers setup, Agentforce Voice integrates seamlessly into your contact center, making it easy to handle scenarios such as agent escalation and context passing.

Agentforce Voice and Voice with Telephony Providers work together to transform your contact center from traditional, static telephony into an intelligent, conversational experience. With Agentforce Voice and Voice with Telephony Providers, provide 24/7 support with built-in agent transfer and escalation capabilities when your customers need them.

- **[Complete the Prerequisites](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_setup_prereqs.htm&release=264.0.0&type=5)**  
    Before you connect an agent to your partner telephony system, complete these prerequisites.
- **[Launch Agentforce Voice Setup](https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_setup.htm&release=264.0.0&type=5)**  
    Agentforce Voice Setup walks you through the entire setup process.
- **[Choose Your Communication Protocol](https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_choose_your_protocol.htm&release=264.0.0&type=5)**  
    Set up Agentforce Voice with PSTN, SIP, Dynamic Routing, or Real-Time Streaming. Setup steps depend on the selected protocol.
- **[Configure Call Routing and Call Escalation for the Agent](https://help.salesforce.com/s/articleView?id=ai.agent_call_routing_escalation.htm&release=264.0.0&type=5)**  
    Configure an Omni-Channel flow to transfer inbound calls to the voice-enabled agent. Create an escalation Omni-Channel flow to disconnect the agent and, if supported by your telephony or CCaaS system, transfer the call to a rep. Add the activated escalation flow to the agent.
- **[Manage Auto-Hangup for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_auto_hangup.htm&release=264.0.0&type=5)**  
    Auto-Hangup is on by default, so your voice-enabled agent ends a call automatically when it has fully addressed the caller's request. Turn it off for an agent with Agentforce Script. If you use partner telephony, also decide whether to turn on a setting that returns the call to your telephony vendor, and prepare your interactive voice response (IVR) flow to read the disconnect reason and route the returned call.
- **[Configure the Channel and Telephony Settings for PSTN](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_pstn_channel_and_telephony_settings.htm&release=264.0.0&type=5)**  
    Create a channel that's used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the procured phone number. When needed, transfer the call to a human service rep.
- **[Configure the Channel and Telephony Settings for SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_sip_channel_and_telephony_settings.htm&release=264.0.0&type=5)**  
    Create a channel that’s used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the SIP address or dynamic routing phone number. When needed, transfer the call to a human service rep.
- **[Configure Channel and Telephony Settings for Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_channel_and_telephony_settings.htm&release=264.0.0&type=5)**  
    Create a channel to manage inbound calls for the Agentforce agent. Configure your telephony system to create a VoiceCall record in Salesforce for every incoming call and transfer calls using real-time streaming. When necessary, transfer calls to a human service rep.
- **[Connecting Related Voice Calls](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls.htm&release=264.0.0&type=5)**  
    When a customer conversation involves call transfers, a separate voice call record can be created in Salesforce for each call segment. This action results in multiple voice call records for the same conversation. To provide a single, comprehensive view and preserve the full call context, connect these related voice call records. Connecting records enables more informed decisions. For instance, you can escalate the call to the appropriate rep based on all gathered information.

#### See Also

- [_Video_: Set Up a Voice-Enabled Agent in Agentforce](https://salesforce.vidyard.com/watch/EkkZ97mTJKmfADwGyFsfsX)
- [_Video_: Configure a PSTN Voice Channel for Agentforce](https://salesforce.vidyard.com/watch/KeRauNU2qt5S6hUR3ZVKkT)