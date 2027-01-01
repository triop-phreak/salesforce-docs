---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a28f544647f597fa044245edd1935644735f17d2ee900cf48c7b7c357ac2dab
title: Publish the AI Agent Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_publish_ai_agent_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_publish_ai_agent_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2ca061bd7cd5bcf52a84e139c043c0d716cd99569bf998e53459125d4d1e4d2
description: Publish a version of the Amazon Q in Connect orchestration AI agent so new contacts use that configuration for Agentforce Voice with Real-Time Streaming. A version is the published snapshot of that agent. Associate the security profile with the versioned agent ARN. In the contact flow, select this version in the Get customer input block so the agent can hand the call to the A2A application.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Publish the AI Agent Version

Publish a version of the Amazon Q in Connect orchestration AI agent so new contacts use that configuration for Agentforce Voice with Real-Time Streaming. A version is the published snapshot of that agent. Associate the security profile with the versioned agent ARN. In the contact flow, select this version in the Get customer input block so the agent can hand the call to the A2A application.

1. To publish the AI agent version, run this command.
    
    ```
    aws qconnect create-ai-agent-version \
      --assistant-id <ASSISTANT_ID> \
      --ai-agent-id <AI_AGENT_ID> \
      --region <REGION>
    ```
2. Associate the security profile with the versioned agent ARN.
    
    ```
    aws connect associate-security-profiles \
      --instance-id <CONNECT_INSTANCE_ID> \
      --entity-arn <AI_AGENT_ARN> \
      --entity-type AI_AGENT \
      --security-profiles Id=<SECURITY_PROFILE_ID> \
      --region <REGION>
    ```

[Configure Inbound Call Transfers When Using Real-Time Streaming](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_realtime_streaming.htm&release=264.0.0&type=5 "To illustrate how to configure inbound call transfers that happen via Real-Time Streaming, this topic describes how to accomplish these tasks with Amazon Connect.")