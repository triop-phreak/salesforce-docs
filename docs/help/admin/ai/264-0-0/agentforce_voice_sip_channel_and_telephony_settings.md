---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe678fa6943b94ff80f8c1907cb1cd05503eaa6540c09b5f864b67133ff4b97f
title: Configure the Channel and Telephony Settings for SIP or Dynamic Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_sip_channel_and_telephony_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_sip_channel_and_telephony_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852eb2c985c1d7607919be0ff6454d38d53dc82438fd7842a482c02d88f8c84a
description: Create a channel that’s used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the SIP address or dynamic routing phone number. When needed, transfer the call to a human service rep.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure the Channel and Telephony Settings for SIP or Dynamic Routing

Create a channel that’s used to manage inbound calls routed to the Agentforce agent. If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the SIP address or dynamic routing phone number. When needed, transfer the call to a human service rep.

- **[Create the Channel for Agentforce Voice with SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_voice_channel_sip.htm&release=264.0.0&type=5)**  
    Create a Messaging channel to manage incoming calls transferred to the Agentforce agent. To route inbound calls to the agent using the SIP address or Dynamic Routing number, create a Messaging channel that maps the SIP address or Dynamic Routing number to the Omni-Channel flow. When an incoming call is transferred using this address or number, the Omni-Channel flow routes the call to the agent assigned to the channel.
- **[Configure Telephony Vendor Settings When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_vendor_settings_sip.htm&release=264.0.0&type=5)**  
    If supported, configure your telephony system to create a VoiceCall record in Salesforce for every incoming call, and then transfer each call to the Agentforce agent using the procured SIP address.
- **[Configure Telephony Vendor Settings When Using Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_dynamic_routing_telephony_settings.htm&release=264.0.0&type=5)**  
    If supported, configure your telephony system to create a VoiceCall record in Salesforce for each incoming call. Then, obtain a dynamic routing number—a temporary, call-specific phone number—to transfer the call to the Agentforce agent.
- **[Connect Related Voice Calls When Using SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_sip.htm&release=264.0.0&type=5)**  
    If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for the same conversation. For example, when an incoming call transfers to an Agentforce agent via SIP or Dynamic Routing, Salesforce creates a separate voice call record for that call leg. If the agent transfers the call to a rep, Salesforce can create a third voice call record. To view the entire conversation with the customer, connect these related voice call records.
- **[Turn on Voice Call Recording and Transcription When Using SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_record_voice_calls.htm&release=264.0.0&type=5)**  
    Turn on voice call recording to record calls between customers and agents. Recordings use stereo separation for easy speaker identification, placing the customer on one channel and the agent on the other. Salesforce stores each recording as an MP3 file and links it directly to its voice call record.
- **[Include Custom SIP Headers and REFER Support](https://help.salesforce.com/s/articleView?id=ai.agent_sip_headers.htm&release=264.0.0&type=5)**  
    Increase the amount of information passed with SIP requests with custom SIP X-headers and handle disconnects more gracefully with SIP REFER.