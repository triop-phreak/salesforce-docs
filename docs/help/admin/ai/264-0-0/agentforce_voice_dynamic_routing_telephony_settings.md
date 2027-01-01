---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebfab85bd3612a043fa75e15c007f3f2796f184f1f5decd8abe45eb8c65be8f2
title: Configure Telephony Vendor Settings When Using Dynamic Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_dynamic_routing_telephony_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_dynamic_routing_telephony_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7968faf5c4cbb230ee69d1d70ae10caf67ac4ccb9b6cd8c80418d4e9b1ce1305
description: If supported, configure your telephony system to create a VoiceCall record in Salesforce for each incoming call. Then, obtain a dynamic routing number—a temporary, call-specific phone number—to transfer the call to the Agentforce agent.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Telephony Vendor Settings When Using Dynamic Routing

If supported, configure your telephony system to create a VoiceCall record in Salesforce for each incoming call. Then, obtain a dynamic routing number—a temporary, call-specific phone number—to transfer the call to the Agentforce agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Dynamic Routing is available only to partner telephony customers, not Salesforce Voice (Native Voice) customers.

- **[Dynamic Routing in a Partner Contact Center](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_dynamic_routing.htm&release=264.0.0&type=5)**  
    For Dynamic Routing, your partner contact center routes incoming calls to the Agentforce agent using a dynamic routing phone number via a PSTN call transfer.
- **[Configure Inbound Call Transfers When Using Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_dynamic_routing.htm&release=264.0.0&type=5)**  
    For each incoming call, configure your partner contact center to get a dynamic routing phone number and then use it to transfer the call to the agent.
- **[Configure Call Escalation When Using Dynamic Routing](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_call_escalation_dynamic_routing.htm&release=264.0.0&type=5)**  
    If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it's escalated and transferring the call to the appropriate rep.