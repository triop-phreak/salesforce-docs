---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f01f54b863178b35dcb977c7e7269e2a9bb0960ce810e578b77a1157948ca86
title: Agentforce Voice for Referrals and Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da08ab69364dcf42326812b04f6e2b2409729f30f2d4edda018a02a7ff82e6de
description: "By using Agentforce Voice for Referrals and Appointment Management, your contact center answers inbound patient calls with a conversational AI voice agent that completes referral and appointment scheduling tasks on its own. Callers speak naturally, as they would to a rep. The voice agent verifies their identity, understands the request, and takes action in Health Cloud: booking an appointment, adding the patient to a waitlist, or capturing referral details for follow-up. When a request falls outside what the voice agent can handle, it hands the call to a rep."
products:
  - Health
release: "264"
---
# Agentforce Voice for Referrals and Appointment Management

By using Agentforce Voice for Referrals and Appointment Management, your contact center answers inbound patient calls with a conversational AI voice agent that completes referral and appointment scheduling tasks on its own. Callers speak naturally, as they would to a rep. The voice agent verifies their identity, understands the request, and takes action in Health Cloud: booking an appointment, adding the patient to a waitlist, or capturing referral details for follow-up. When a request falls outside what the voice agent can handle, it hands the call to a rep.

Contact centers are the front door to care, but call volume routinely outpaces the number of available reps. Long holds, abandoned calls, and patients who can't get through after hours are common results. Agentforce Voice answers every call immediately and resolves routine requests without a rep, so your team can focus on the conversations that genuinely require a human.

- Meet demand without adding headcount
    
    The voice agent handles routine scheduling, waitlist, and referral calls autonomously, absorbing spikes in volume without new hires.
- Give patients access around the clock
    
    Patients reach a capable voice agent at any hour, including nights and weekends, instead of waiting for business hours.
- Cut hold times and abandoned calls
    
    The voice agent answers immediately so callers spend less time waiting and are less likely to hang up.
- Reserve reps for complex needs.
    
    Routine work is automated, so your reps spend their time where human judgment matters most.

## How It Works

When a patient calls, Agentforce Voice verifies their identity, interprets the request in natural speech, and uses Intelligent Appointment Management (IAM) APIs to find and book matching availability. If no slot fits, the voice agent offers a waitlist. If the call is about a referral, the voice agent captures the details and routes them for follow-up. The voice agent collects any missing information during the conversation, confirms the outcome with the caller, and escalates to a rep when a request goes beyond its scope. Voice usage is billed through Digital Wallet on a usage-based model.

- **[Set Up Agentforce Voice for Referrals and Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_setup.htm&release=264.0.0&type=5)**  
    To help a conversational AI voice agent answer inbound patient calls and complete referrals and scheduling on its own, complete each section of setup in order.

#### See Also

- [_Salesforce Help_: Create a Voice-Enabled Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_voice.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_setup.htm&type=5&language=en_US)