---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c710743153f8c69ae15cd2301e0f41574fd0e1fbe9036fafb72b7ce1175e2f0e
title: Configure Call Escalation When Using SIP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/telephony_configure_call_escalation_sip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.telephony_configure_call_escalation_sip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb761cc24bb3bab606bf8b5e436aef39a514f3d64f132274e5e32059d99d9641
description: If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it’s escalated and transferring the call to the appropriate rep. To illustrate how this works with SIP, this topic describes how to accomplish this task using Salesforce Voice with Partner Telephony from Genesys. Specifically, configure the Genesys inbound flow to resume the call where it left off, which is after the original call is transferred to the agent, and route it to a service rep.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Call Escalation When Using SIP

If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it’s escalated and transferring the call to the appropriate rep. To illustrate how this works with SIP, this topic describes how to accomplish this task using Salesforce Voice with Partner Telephony from Genesys. Specifically, configure the Genesys inbound flow to resume the call where it left off, which is after the original call is transferred to the agent, and route it to a service rep.

## Create a Queue in Genesys

Create a queue for escalated calls that will be accepted and handled by service reps.

1. In Genesys Architect, go to **User Management** | **Queues**.
2. Click **New**.
3. Enter the general properties for the queue.
    
    ![A queue in Genesys](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_queue.png)
4. In the Routing Method field in the Routing tab, select **Standard Routing (Default)**.
    
    ![Routing settings for the queue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_queue_routing.png)
5. In the Members tab, add users to the queue.
6. In the Voice tab, turn on recording and transcription.
7. Save the queue.

## Configure the Escalation Flow

Create a flow that routes escalated calls to service reps.

1. In Genesys Architect, edit the escalation flow.
    
    ![Escalation flow in flow list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_flows.png)
2. To transfer the call to a new destination, add a Transfer to ACD block with these properties.
    1. Enter a name for the block.
    2. To transfer the call to a queue, select the escalation queue that you created in the previous step.
        
        ![Transfer to ACD details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_flow_transfer-to-acd.png)
3. Save the flow.

## Configure the Inbound Flow to Trigger the Escalation Flow

Ending a call triggers the post-call flow. To kick off the escalation flow that you just configured, configure the post-call flow.

1. In Genesys Architect, open the inbound call flow that routes incoming calls.
2. In the Set Post-Flow block, complete these steps.
    1. In the Name field, enter a name, like Set Post-Flow.
    2. In the Target field, select **Caller**.
    3. In the Action Type field, select your escalation flow, which triggers after the inbound flow.
    4. In the Invocation Data field, add the voice call ID.
        
        ![Set Post-Flow details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_flow_inbound_set-post-flow.png)
3. Save the flow.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Position the Set Post-Flow block before the Transfer to Number block in the flow. If you place it after the Transfer to Number block or at the end of the IVR flow, the call is handed off before the post-flow instruction can take effect. This misconfiguration causes the call to disconnect rather than route to the escalation flow.

![Sample escalation flow in Genesys](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/escalation_flow_genesys.png)