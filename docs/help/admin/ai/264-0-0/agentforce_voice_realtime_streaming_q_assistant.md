---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d368e941b28d45adab620fab8c830fbe7631acffdd15a907f221f3658870aeb
title: Create a Q in Connect Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_realtime_streaming_q_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_q_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38c1aaeba877ec29250ee5e4db6307220cdb4ef50fd81c51ca802722a58daa4b
description: Create an Amazon Q in Connect assistant and associate it with your Amazon Connect instance. Amazon Q in Connect is the Amazon Connect generative AI service that hosts the orchestration AI agent used to hand live calls to Agentforce Voice with Real-Time Streaming.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Q in Connect Assistant

Create an Amazon Q in Connect assistant and associate it with your Amazon Connect instance. Amazon Q in Connect is the Amazon Connect generative AI service that hosts the orchestration AI agent used to hand live calls to Agentforce Voice with Real-Time Streaming.

If the instance already has a Q in Connect assistant, continue to the next step.

1. To create the assistant and associate it with the instance, run this command.
    
    ```
    aws qconnect create-assistant \
      --name my-assistant \
      --type AGENT \
      --region <REGION>
    ```
2. To associate the assistant with the instance, run this command.
    
    ```
    aws connect create-integration-association \
      --instance-id <CONNECT_INSTANCE_ID> \
      --integration-type WISDOM_ASSISTANT \
      --integration-arn <ASSISTANT_ARN> \
      --region <REGION>
    ```
3. Save the assistant ID and ARN. You’ll use them later.

Next, [Configure WebSocket Authentication for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_authentication.htm&release=264.0.0&type=5 "Configure the JSON Web Token (JWT) that Amazon Connect sends to secure the WebSocket connection for Agentforce Voice with Real-Time Streaming. If you are a Salesforce Voice with Telephony Providers customer, Salesforce rotates the token and stores it in AWS Secrets Manager. If you aren’t, deploy SalesforceJwtRotatorNonScvStack and replace the private-key placeholder. Save the token secret’s ARN for the agent-to-agent application.").