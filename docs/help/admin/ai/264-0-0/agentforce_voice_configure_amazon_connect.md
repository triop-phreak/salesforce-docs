---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f077306ad53d62b59bd504a301ca5f10ee04da36c2518dbf2ea8b86d3484cd85
title: Configure Amazon Connect for Agentforce Voice Real-Time Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_configure_amazon_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_configure_amazon_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034859f09d805ba15628e25aa1459dc4232fa265f03fe4a2d66fe22543f44ef5
description: Configure Amazon Connect to hand off live voice calls to a voice-enabled Agentforce Service agent. Create the A2A application, associate it with your Amazon Connect instance, and add it to a security profile.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Amazon Connect for Agentforce Voice Real-Time Streaming

Configure Amazon Connect to hand off live voice calls to a voice-enabled Agentforce Service agent. Create the A2A application, associate it with your Amazon Connect instance, and add it to a security profile.

The configuration involves multiple command-line steps. Use the AWS Command Line Interface (CLI) for most commands. Use `awscurl` for the A2A application and multi-agent AI configurations that AWS CLI doesn't support Sign each setup request with AWS Signature Version 4 (SigV4).

- **[Before You Configure Amazon Connect for Real-time Streaming](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_before_you_begin.htm&release=264.0.0&type=5)**  
    Complete these prerequisites before you configure Amazon Connect to hand off a call to Agentforce Voice.
- **[Configure AWS Access](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_aws_access.htm&release=264.0.0&type=5)**  
    Confirm that your Amazon account can create resources for Agentforce Voice with Real-Time Streaming. Configure settings using your root user account or grant the required permissions to an IAM user or role.
- **[Create a Q in Connect Assistant](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_q_assistant.htm&release=264.0.0&type=5)**  
    Create an Amazon Q in Connect assistant and associate it with your Amazon Connect instance. Amazon Q in Connect is the Amazon Connect generative AI service that hosts the orchestration AI agent used to hand live calls to Agentforce Voice with Real-Time Streaming.
- **[Configure WebSocket Authentication for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_authentication.htm&release=264.0.0&type=5)**  
    Configure the JSON Web Token (JWT) that Amazon Connect sends to secure the WebSocket connection for Agentforce Voice with Real-Time Streaming. If you are a Salesforce Voice with Telephony Providers customer, Salesforce rotates the token and stores it in AWS Secrets Manager. If you aren’t, deploy SalesforceJwtRotatorNonScvStack and replace the private-key placeholder. Save the token secret’s ARN for the agent-to-agent application.
- **[Create the A2A Application](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_create_a2a_application.htm&release=264.0.0&type=5)**  
    Create an A2A application so that Amazon Connect can open the live WebSocket connection for Agentforce Voice with Real-Time Streaming. Register the application with your Agentforce WebSocket URL and JSON Web Token (JWT) secret, associate it with your Amazon Connect instance, and then allow it on a dedicated security profile.
- **[Add Agentforce as the Voice Collaborator](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_add_voice_collaborator.htm&release=264.0.0&type=5)**  
    Create an Amazon Q in Connect orchestration AI agent. This agent hands the live call to Agentforce Voice with Real-Time Streaming on the first turn. Point the agent at the A2A application that you registered. Let Agentforce speak to the caller in its own voice. Then associate the security profile that you created with this agent. Connect streams PCM audio at 8 kHz, 16 kHz, or 24 kHz.
- **[Create the Amazon Lex Bot](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_create_amazon_lex_bot.htm&release=264.0.0&type=5)**  
    Create an Amazon Lex V2 bot so that Amazon Connect can send the live voice contact to the Amazon Q in Connect assistant for Agentforce Voice with Real-Time Streaming.
- **[Publish the AI Agent Version](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_publish_ai_agent_version.htm&release=264.0.0&type=5)**  
    Publish a version of the Amazon Q in Connect orchestration AI agent so new contacts use that configuration for Agentforce Voice with Real-Time Streaming. A version is the published snapshot of that agent. Associate the security profile with the versioned agent ARN. In the contact flow, select this version in the Get customer input block so the agent can hand the call to the A2A application.

#### See Also

- [_Amazon Documentation:_ Set up collaboration with an external AI agent](https://docs.aws.amazon.com/connect/latest/adminguide/a2a-setup-external.html)