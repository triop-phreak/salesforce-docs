---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f39a487bd274819bf507382c65215eca56de2194defc5fb0d874dec3bbf9ba50
title: Alternative Call Flow for Handling Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_alternative_call_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_alternative_call_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fef8583afcd5c4c6f46e5e45fc5a43b62c7b6c93b88ae5ab3b033ac35faaf27
description: If your telephony partner creates a third voice call record (VC3) to transfer the call to a human service rep, use this alternative call flow. For example, you might create a third record if you are unable to transfer VC1 to the rep.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Alternative Call Flow for Handling Calls

If your telephony partner creates a third voice call record (VC3) to transfer the call to a human service rep, use this alternative call flow. For example, you might create a third record if you are unable to transfer VC1 to the rep.

The section highlighted in yellow shows the difference between the recommended and alternative call flows.

![The alternative call flow for handling calls.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agentforce_voice_call_flow_alternative.png)

This diagram illustrates these steps in a call flow.

1. First, the telephony system receives an incoming call.
2. If configured, the telephony system creates the Initial voice call record (VC1).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)
    
    Tip To create a voice call record in Salesforce, use the [VoiceCalls](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) Telephony Integration API.
3. If configured, the telephony system transfers the call to an agent using the specified communication protocol.
    1. If the transfer happens with PSTN:
        
        1. Salesforce creates the Agent voice call record (VC2).
        2. If the Connect Related Calls option is enabled for Agentforce Voice, then Salesforce automatically connects the VC1 and VC2 records. If the option is disabled, the voice call records aren’t connected.
    2. If the transfer happens with SIP:
        
        1. Salesforce creates the Agent voice call record (VC2).
        2. If the ID of the VC1 voice call record is passed into the `callid` parameter in the UUI header, then Salesforce automatically connects the VC1 and VC2 records. If the parameter isn’t provided, the voice call records aren’t connected.
4. If the customer hangs up, the VC1 and VC2 calls end.
5. If the agent escalates the call to a human service rep, transfer the call to the rep, end VC1 and VC2, and create VC3. Connect VC3 with VC1 or VC2, whichever works best for you. When the conversation concludes, the VC3 call ends.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)
    
    Tip If your partner supports setting the previous voice call when they create a voice call record for the Rep voice call (VC3), enter VC2’s ID as the previous call ID. If your partner doesn’t support it, do it manually. For inspiration, check out [Alternative Call Flow for Handling Calls](https://help.salesforce.com/s/articleView?id=ai.agent_alternative_call_flow.htm&release=264.0.0&type=5 "If your telephony partner creates a third voice call record (VC3) to transfer the call to a human service rep, use this alternative call flow. For example, you might create a third record if you are unable to transfer VC1 to the rep.").