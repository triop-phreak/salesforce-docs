---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3b057c27d9b37307f0c3ee2d6f73769f99e935b889211f2e7f0d1430286bb53
title: Configure Inbound Call Transfers When Using Real-Time Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/telephony_configure_inbound_call_transfers_realtime_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_realtime_streaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b68d4003d293c1e43e1eb9ff553a3d23767c2c60bfe76d1091ecdfd6b1957799
description: To illustrate how to configure inbound call transfers that happen via Real-Time Streaming, this topic describes how to accomplish these tasks with Amazon Connect.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Inbound Call Transfers When Using Real-Time Streaming

To illustrate how to configure inbound call transfers that happen via Real-Time Streaming, this topic describes how to accomplish these tasks with Amazon Connect.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip If [Salesforce Voice with Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_setup.htm&language=en_US) or [Bring Your Own Channel for CCaaS](https://help.salesforce.com/s/articleView?id=service.byoc_ccaas_setup.htm&language=en_US) is completely set up, use the createVoiceCall method in the Amazon Connect Lambda function or the [createVoiceCall REST API](https://developer.salesforce.com/docs/atlas.en-us.258.0.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm) to create a VoiceCall record. Specify the same AI agent version across all blocks within the flow.

1. In Amazon Connect Flow Designer, create an Amazon Connect inbound flow. To quickly create an inbound flow, make a copy of the Sample SCV Inbound Flow.
    
    An inbound flow handles incoming calls to your organization’s Amazon Connect instance and routes the calls to their correct destination, such as a rep, a queue, or even an Agentforce agent. For information about how Voice with Telephony Providers uses these flows and to see sample flows, see [Amazon Connect Flows](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_contact_flows.htm) and [Sample Flows](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_contact_flows_sample_flows.htm).
2. Add the Set Logging Behavior block and turn on logging.
3. To create a VoiceCall record in Salesforce, add an AWS Lambda Function block to the flow and call the `createVoiceCall` method.
    
    The Sample SCV Inbound Flow contains the AWS Lambda Function block already.
    
    ![The settings show how to call the method to create voice call records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/amazon_flow_invoke_awsLambdaFunction.png)
4. Add the Connect assistant block. In the block, set to the Q in Connect assistant ARN and select the Amazon orchestrator AI agent that you previously created. Don’t use the orchestration agent ARN.
    
    This block opens the session and writes `$.Wisdom.SessionArn` on the contact. A successful Connect assistant block doesn’t start Lex and doesn’t hand the caller to Agentforce.
5. To transfer the call to the Agentforce agent, add the Get customer input block.
    1. In the Amazon Lex tab of the Get customer input block, select the agent (Lex V2 bot) and alias.
    2. For the Select a Domain field, enter the assistant ARN.
    3. For the AI Agent - Self Service field, select **Select AI Agent**, and then enter the name and version of the orchestration AI agent.
    4. Set the session attribute `x-amz-lex:q-in-connect:ai-agent-arn` to the versioned ARN of the orchestration AI agent. For example, `arn:aws:wisdom:<REGION>:<ACCOUNT_ID>:ai-agent/<ASSISTANT_ID>/<AI_AGENT_ID>:<version>`.
6. Optionally, configure the customer experience when you transfer to the agent. For example, play music or add text-to-speech that tells the customer that the call is being transferred to an agent.
    
    ![The settings show what the agent will say at this point in the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/amazon_flow_announce_transfer_to_agent.png)
7. Click **Save**.
8. Connect the inputs and outputs of the new blocks that you added to the flow.
    
    Here’s a sample flow that highlights the added blocks.
    
    ![Completed Amazon Connect inbound contact flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/amazon_connect_inbound_contact_flow_complete_websocket.png)
9. Save and publish the Amazon Connect flow.
10. In the Phone Numbers page, open the provisioned inbound phone number and assign the connect flow to it. If you don’t already have a provisioned inbound phone number, you can claim it in the Phone Numbers page.
    
    ![This page shows all claimed phone numbers for your Amazon Connect instance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/amazon_connect_claimed_phone_number.png)
11. To test that the call is transferred to the voice-enabled agent, call the inbound call phone number.
12. Point the contact flow to the same version.

Next, [Configure Call Escalation When Using Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_call_escalation_realtime_streaming.htm&release=264.0.0&type=5 "If the agent call is escalated to a rep, the agent is disconnected and the telephony system resumes the call. If supported, configure the telephony system to handle the escalated call, including resuming the call when it’s escalated and transferring the call to the appropriate rep.").