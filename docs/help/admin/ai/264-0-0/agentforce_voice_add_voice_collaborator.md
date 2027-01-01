---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9943057e2149b6992f08dba8245a2eb960ab74310c373be8b38acf7a96d937ac
title: Add Agentforce as the Voice Collaborator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_add_voice_collaborator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_add_voice_collaborator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3ccb8eeb37f4435b8bbf145750bf87fdb05c581806bcd0122980f1162dbd609
description: Create an Amazon Q in Connect orchestration AI agent. This agent hands the live call to Agentforce Voice with Real-Time Streaming on the first turn. Point the agent at the A2A application that you registered. Let Agentforce speak to the caller in its own voice. Then associate the security profile that you created with this agent. Connect streams PCM audio at 8 kHz, 16 kHz, or 24 kHz.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add Agentforce as the Voice Collaborator

Create an Amazon Q in Connect orchestration AI agent. This agent hands the live call to Agentforce Voice with Real-Time Streaming on the first turn. Point the agent at the A2A application that you registered. Let Agentforce speak to the caller in its own voice. Then associate the security profile that you created with this agent. Connect streams PCM audio at 8 kHz, 16 kHz, or 24 kHz.

1. Create the AI agent.
    
    ```
    awscurl --service wisdom --region <REGION> --profile <AWS_PROFILE> -X POST \
      --header 'Content-Type: application/json' \
      --data '{
        "name": "agentforce-voice-orchestrator",
        "type": "ORCHESTRATION",
        "visibilityStatus": "PUBLISHED",
        "configuration": {
          "orchestrationAIAgentConfiguration": {
            "connectInstanceArn": "arn:aws:connect:<REGION>:<ACCOUNT_ID>:instance/<CONNECT_INSTANCE_ID>",
            "toolConfigurations": [
              {
                "toolName": "Complete",
                "toolType": "RETURN_TO_CONTROL",
                "inputSchema": { "type": "object", "properties": {}, "additionalProperties": false }
              }
            ],
            "multiAgentConfigurations": [
              {
                "handoffAgentConfiguration": {
                  "agentTarget": { "applicationId": "<APPLICATION_ID>" },
                  "instruction": {
                    "instruction": "Hand off the voice conversation to Agentforce. Agentforce uses its own voice for the customer conversation."
                  },
                  "audioStreamingEnabled": true,
                  "immediateHandoff": true
                }
              }
            ]
          }
        }
      }' \
      https://wisdom.<REGION>.amazonaws.com/assistants/<ASSISTANT_ID>/aiagents
    ```
2. Associate the security profile with the unversioned agent. After you publish a version, associate the profile with the versioned ARN as well.
    
    ```
    aws connect associate-security-profiles \
      --instance-id <CONNECT_INSTANCE_ID> \
      --entity-arn <AI_AGENT_ARN> \
      --entity-type AI_AGENT \
      --security-profiles Id=<SECURITY_PROFILE_ID> \
      --region <REGION>
    ```

Next, [Create the Amazon Lex Bot](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_create_amazon_lex_bot.htm&release=264.0.0&type=5 "Create an Amazon Lex V2 bot so that Amazon Connect can send the live voice contact to the Amazon Q in Connect assistant for Agentforce Voice with Real-Time Streaming.").