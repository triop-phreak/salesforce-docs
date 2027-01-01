---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c3b04122f2d531a3805b1d2e5792b6848fb05920a2aa7a9817c5eb457f05e8
title: Connecting Related Voice Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_connect_related_voice_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88318931256e06be5298077ec8f68e91dc4fdaeee291a13a1df65993209dd7e
description: When a customer conversation involves call transfers, a separate voice call record can be created in Salesforce for each call segment. This action results in multiple voice call records for the same conversation. To provide a single, comprehensive view and preserve the full call context, connect these related voice call records. Connecting records enables more informed decisions. For instance, you can escalate the call to the appropriate rep based on all gathered information.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connecting Related Voice Calls

When a customer conversation involves call transfers, a separate voice call record can be created in Salesforce for each call segment. This action results in multiple voice call records for the same conversation. To provide a single, comprehensive view and preserve the full call context, connect these related voice call records. Connecting records enables more informed decisions. For instance, you can escalate the call to the appropriate rep based on all gathered information.

When two voice call records are connected, each record links to the other in the Previous Call or Next Call field in the Voice Call record page. Each record contains details about that specific call segment, including the transcript and, if supported, the recording.

![The Voice Call page shows the related call in the Previous Call field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_voice_call_record.png)

When a call is transferred to Agentforce Voice, the linkage between the original and transferred VoiceCall records requires the original caller's phone number to be preserved as the caller ID. If a different caller ID is presented during the transfer, Salesforce can’t link the VoiceCall records for the related call legs. For example, you specify a caller ID number in the Transfer to Phone block of an Amazon Connect flow. As a result, the transferred leg arrives in Salesforce with the AWS Connect number as the caller identity, instead of the original caller's phone number. Because call linking relies on matching the original caller's number across both legs of the call, this mismatch prevents Salesforce from associating the source VoiceCall record with the Agentforce VoiceCall record.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Using an invalid or unauthorized caller ID can result in calls being marked as spam, rejected, or blocked by carriers in certain regions, preventing the call from being successfully connected to the Agentforce Voice agent.

If you’re a Salesforce Voice with Telephony Providers customer, often, the calls can be automatically connected. In other cases, to preserve the call context across related records, you must manually connect the related calls.

If you aren’t a Salesforce Voice with Telephony Providers customer, connecting calls isn’t supported. Salesforce creates a voice call record between the customer and the Agentforce agent, but no other records.

- **[Types of Voice Call Records](https://help.salesforce.com/s/articleView?id=ai.agent_related_voice_calls_types.htm&release=264.0.0&type=5)**  
    For each incoming call, you can have these types of related voice call records.
- **[Recommended Call Flow for Handling Calls](https://help.salesforce.com/s/articleView?id=ai.agent_recommended_call_flow.htm&release=264.0.0&type=5)**  
    The recommended call flow minimizes the number of voice call records and connects related records. When possible, use this flow for handling the different legs of the call.
- **[Alternative Call Flow for Handling Calls](https://help.salesforce.com/s/articleView?id=ai.agent_alternative_call_flow.htm&release=264.0.0&type=5)**  
    If your telephony partner creates a third voice call record (VC3) to transfer the call to a human service rep, use this alternative call flow. For example, you might create a third record if you are unable to transfer VC1 to the rep.

#### See Also

- [Connect Related Voice Calls When Using PSTN](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_pstn.htm&release=264.0.0&type=5 "When an incoming call is transferred to an Agentforce agent using PSTN, a separate voice call record is created in Salesforce for that leg of the call. As a result, you have two voice call records for this conversation with the customer. If you are a Salesforce Voice with Telephony Providers customer, to get a complete view of the entire conversation, connect the Initial and the Agent voice call records.")
- [Connect Related Voice Calls When Using SIP or Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_sip.htm&release=264.0.0&type=5 "If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for the same conversation. For example, when an incoming call transfers to an Agentforce agent via SIP or Dynamic Routing, Salesforce creates a separate voice call record for that call leg. If the agent transfers the call to a rep, Salesforce can create a third voice call record. To view the entire conversation with the customer, connect these related voice call records.")
- [Connect Related Voice Calls When Using Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_realtime_streaming.htm&release=264.0.0&type=5 "If you’re a Salesforce Voice with Telephony Providers customer, Salesforce can create multiple voice call records for a single conversation. For instance, one record stores the interaction between the customer and the Agentforce agent, while another stores an escalated conversation between the customer and a human representative. Because these records don't share an identifier by default, Salesforce can't automatically associate them with the same call. To allow representatives to easily view the agent leg of a call, use custom fields to link the related voice call records.")