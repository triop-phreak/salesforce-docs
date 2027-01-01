---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3c57f4963963e3c1ac41bcda227f80496543542c5caf77fe736480ab2972c1d
title: Choose Your Communication Protocol
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_agentforce_voice_choose_your_protocol.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_agentforce_voice_choose_your_protocol.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90be140f6057f7680a44f8866fc7e59146b8f42b25c1dce303f8cc35945d6c79
description: Set up Agentforce Voice with PSTN, SIP, Dynamic Routing, or Real-Time Streaming. Setup steps depend on the selected protocol.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Choose Your Communication Protocol

Set up Agentforce Voice with PSTN, SIP, Dynamic Routing, or Real-Time Streaming. Setup steps depend on the selected protocol.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d105466e75">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105466e78">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105466e75 ">To build and manage Service Agents:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d105466e78 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Use one of these protocols to route calls to an agent.

Public Switched Telephone Network (PSTN)

With PSTN, you use a permanent, fixed phone number to transfer incoming calls to your agent. Configure your partner contact center to claim this number and route calls to it.

- **Regional availability:** US and Canada only
- **Call travels over:** Phone network
- **Call context passed to Salesforce:** None. Salesforce identifies the org from the static number. See [Connect Related Voice Calls When Using PSTN](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_pstn.htm&release=264.0.0&type=5 "When an incoming call is transferred to an Agentforce agent using PSTN, a separate voice call record is created in Salesforce for that leg of the call. As a result, you have two voice call records for this conversation with the customer. If you are a Salesforce Voice with Telephony Providers customer, to get a complete view of the entire conversation, connect the Initial and the Agent voice call records.").
- **Partner requirement:** Any partner contact center

Choose PSTN for US or Canada setups that don't require partner-side API calls. PSTN relies on Caller ID, so concurrent calls might not link context reliably. For more reliable context linking, use a different communication protocol.

For details, see [Configure the Channel and Telephony Settings for PSTN](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_pstn_channel_and_telephony_settings.htm&release=264.0.0&type=5 "Create a channel that's used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the procured phone number. When needed, transfer the call to a human service rep.").

Session Initiation Protocol (SIP)

Your telephony partner sends calls directly to Salesforce over the internet, using a SIP trunk. The SIP message includes the call context in its header, eliminating the need for a Salesforce phone number. Configure your partner contact center to transfer inbound calls to the agent using this SIP address.

- **Regional availability:** Global
- **Call travels over:** Internet (IP)
- **Call context passed to Salesforce:** Full context via SIP headers. See [Connect Related Voice Calls When Using SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_sip.htm&release=264.0.0&type=5 "If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for the same conversation. For example, when an incoming call transfers to an Agentforce agent via SIP or Dynamic Routing, Salesforce creates a separate voice call record for that call leg. If the agent transfers the call to a rep, Salesforce can create a third voice call record. To view the entire conversation with the customer, connect these related voice call records.").
- **Partner requirement:** Requires integration with a vetted partner. For a list of supported partners, see [Agentforce Voice with SIP Regional Availability Chart](https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-partner-regional-availability.html).

Choose SIP for a direct connection with low call-setup latency. Routing calls over an encrypted IP connection (SIP-over-TLS) bypasses PSTN carriers, avoiding per-country routing variability and translation issues. SIP requires a vetted telephony partner and an IP-level SIP trunk between the partner's SBC and Salesforce's SBC.

For details, see [Configure the Channel and Telephony Settings for SIP](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_sip_channel_and_telephony_settings.htm&release=264.0.0&type=5 "Create a channel that’s used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the SIP address or dynamic routing phone number. When needed, transfer the call to a human service rep.").

Dynamic Routing

Salesforce dynamically allocates a routable phone number via an API request. Use this number to transfer calls to the agent.

- **Regional availability:** Global (where supported)
- **Call travels over:** Hybrid (phone network + internet)
- **Call context passed to Salesforce:** Full context via the Voice Context Registry. See [Connect Related Voice Calls When Using SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_sip.htm&release=264.0.0&type=5 "If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for the same conversation. For example, when an incoming call transfers to an Agentforce agent via SIP or Dynamic Routing, Salesforce creates a separate voice call record for that call leg. If the agent transfers the call to a rep, Salesforce can create a third voice call record. To view the entire conversation with the customer, connect these related voice call records.").
- **Partner requirement:** Any partner contact center that can make an API call

Choose Dynamic Routing to support callers outside the US and Canada without additional telephony licensing or specific partner restrictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Agentforce Voice with Dynamic Routing doesn't support voice call recording.

For details, see [Configure Telephony Vendor Settings When Using Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_dynamic_routing_telephony_settings.htm&release=264.0.0&type=5 "If supported, configure your telephony system to create a VoiceCall record in Salesforce for each incoming call. Then, obtain a dynamic routing number—a temporary, call-specific phone number—to transfer the call to the Agentforce agent.").

Real-time Streaming

Your telephony partner streams live audio directly to Salesforce over a secure WebSocket connection. The WebSocket handshake carries real-time audio, allowing Salesforce to stream bidirectional audio directly with the voice-enabled agent. You configure your partner contact center to stream inbound call audio to the Agentforce Voice media gateway over WebSocket.

- **Regional availability:** Global
- **Call travels over:** Internet (WebSocket)
- **Call context passed to Salesforce:** To pass the context to Salesforce, see [Connect Related Voice Calls When Using Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_realtime_streaming.htm&release=264.0.0&type=5 "If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for a single conversation. For instance, one record stores the interaction between the customer and the Agentforce agent, while another stores an escalated conversation between the customer and a human representative. Because these records don't share an identifier by default, Salesforce can't automatically associate them with the same call. To allow representatives to easily view the agent leg of a call, use custom fields to link the related voice call records.").
- **Partner requirement:** Supported by Amazon Connect. You can use Agentforce Voice with Real-Time Streaming with Salesforce Voice with Amazon Connect, Salesforce Voice with Partner Telephony from Amazon Connect, and Salesforce Contact Center with Amazon Connect.

Choose Real-time Streaming if your partner contact center is Amazon Connect and you want to use direct, low-latency bidirectional audio streaming with Agentforce Voice without requiring PSTN or SIP call transfers.

For details, see [Configure Channel and Telephony Settings for Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_channel_and_telephony_settings.htm&release=264.0.0&type=5 "Create a channel to manage inbound calls for the Agentforce agent. Configure your telephony system to create a VoiceCall record in Salesforce for every incoming call and transfer calls using real-time streaming. When necessary, transfer calls to a human service rep.").

**Comparison Summary of Communication Protocols**

Review this comparison table to choose the right communication protocol for transferring incoming calls to agents.

    
| Feature | PSTN | SIP | Dynamic Routing | Real-Time Streaming |
| --- | --- | --- | --- | --- |
| Regional availability | US and Canada | Global | Global ([where supported](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_reserve_routable_number.htm)) | Global |
| Phone number | Permanent, static | Not Applicable | Temporary, per-call | Not Applicable |
| Call travels over | Phone network | Internet | Phone network | Internet (WebSocket) |
| Carry call context between agent and human-rep voice call | Yes | Yes | Yes | Yes |
| Supported partners | Any | [Limited](http://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-sip-partner-regional-availability.html) | Any | Amazon Connect |
| Additional telephony licensing | Required | Not required | Required | Not required |