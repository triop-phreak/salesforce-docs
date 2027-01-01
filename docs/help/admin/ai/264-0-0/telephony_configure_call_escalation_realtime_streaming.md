---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e049f9fbc8f45c7ce69703d1837e8b9a8b5d7844ccf95b6ab7f87873fc803c0b
title: Configure Call Escalation When Using Real-Time Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/telephony_configure_call_escalation_realtime_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.telephony_configure_call_escalation_realtime_streaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07cc384645f9cec0cd64c812df6cad7ddd887e257e10def53e4d70335eea60dd
description: If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it’s escalated and transferring the call to the appropriate rep.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Call Escalation When Using Real-Time Streaming

If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it’s escalated and transferring the call to the appropriate rep.

To illustrate how this works with Real-Time Streaming, this topic describes how to accomplish this task using Salesforce Voice with Partner Telephony from Amazon Connect. Specifically, configure the Amazon Connect inbound flow to resume the call where it left off, which is after the original call is transferred to the agent, and route it to a service rep.

1. In Amazon Connect Flow Designer, edit the inbound Amazon Connect flow.
2. Configure the telephony logic to route the call. For example, to transfer the call to an Omni-Channel flow that routes the call to a rep, add a Transfer to Flow block in the Amazon flow.
    
    ![The inbound flow shows the Transfer to Flow action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/amazon_connect_inbound_contact_flow_transfer_to_flow_websocket.png)
3. Save and publish the Amazon Connect flow.