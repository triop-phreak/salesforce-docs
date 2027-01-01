---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebacf3fc8dfce935d479afa3af1e643d47a78b46a393300dd20a39cdbf4e424e
title: Create the A2A Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_create_a2a_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_create_a2a_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 620822bf22646d142764be87fc19217169aba14ae8cffa654d8b9f2faeee8fc1
description: Create an A2A application so that Amazon Connect can open the live WebSocket connection for Agentforce Voice with Real-Time Streaming. Register the application with your Agentforce WebSocket URL and JSON Web Token (JWT) secret, associate it with your Amazon Connect instance, and then allow it on a dedicated security profile.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create the A2A Application

Create an A2A application so that Amazon Connect can open the live WebSocket connection for Agentforce Voice with Real-Time Streaming. Register the application with your Agentforce WebSocket URL and JSON Web Token (JWT) secret, associate it with your Amazon Connect instance, and then allow it on a dedicated security profile.

## Register the A2A Application

Register the A2A application with the public WebSocket URL and JSON Web Token (JWT) secret for Agentforce Voice with Real-Time Streaming. When you’re done, save the application ID and ARN. You use the ARN when you associate the application with your Amazon Connect instance. Also confirm the application type, URL, authentication type, and JWT secret ARN.

Because the registration fails when the WebSocket URL isn’t public or when authentication is omitted, consider these guidelines when you register the application.

- `AccessUrl` is the public `wss://` URL that Salesforce gives you for your org.
- Use a public TLS WebSocket URL.
- `AuthConfig` is required.
- `AccessUrl` uses this format: `wss://{MyDomain}.my.salesforce-scrt.com/agent-relay/v1/a2a/ws`
    
    where `{MyDomain}.my.salesforce-scrt.com/agent-relay/v1/a2a/ws` is the WebSocket URL and `{MyDomain}` is a value configured as part of Salesforce setup.

1. Register the application.
    
    ```
    awscurl --service app-integrations --region <REGION> -X POST \
      --header 'Content-Type: application/json' \
      --data '{
        "Name": "agentforce-voice",
        "Namespace": "agentforce-voice",
        "Description": "Agentforce Voice real-time streaming",
        "ApplicationSourceConfig": {
          "ExternalUrlConfig": {
            "AccessUrl": "wss://<WEBSOCKET_URL>"
          }
        },
        "ApplicationType": "A2A_SERVER",
        "AuthConfig": {
          "AuthType": "API_KEY",
          "CredentialProviderIdentifier": "<JWT_SECRET_ARN>"
        }
      }' \
      https://app-integrations.<REGION>.amazonaws.com/applications
    ```
2. Save application `Id` and `Arn` from the response. Read the application back and confirm these values.
    
    - `ApplicationType` is `A2A_SERVER`.
    - `AccessUrl` is your WebSocket URL.
    - `AuthType` is `API_KEY`.
    - `CredentialProviderIdentifier` is the JWT secret ARN in the Connect region. Don’t create a second API-key secret.

## Associate the Application with the Amazon Connect Instance

Associate the registered A2A application with your Amazon Connect instance so the instance can open the WebSocket connection for Agentforce Voice with Real-Time Streaming. Use the application ARN you saved when you registered the application.

Associate the application with the instance.

```
aws connect create-integration-association \
  --instance-id <CONNECT_INSTANCE_ID> \
  --integration-type APPLICATION \
  --integration-arn <APPLICATION_ARN> \
  --region <REGION>
```

This command returns an integration association ID and ARN.

## Create the Security Profile

Create a dedicated Amazon Connect security profile for the A2A application that you associated with the instance. The profile lets the Amazon Q in Connect orchestration AI agent delegate to that application. The new profile doesn’t allow the application yet.

To create the empty, dedicated profile, run this command.

```
aws connect create-security-profile \
  --security-profile-name <YOUR_PROFILE_NAME> \
  --description "Allows the Amazon Q orchestration agent to delegate to the Salesforce A2A relay" \
  --instance-id <CONNECT_INSTANCE_ID> \
  --region <REGION>
```

The command returns a security profile ID and ARN. The command doesn’t yet grant access to the A2A application or attach the profile to an AI agent. Let’s complete those steps next.

## Allow the Application on the Security Profile

Allow the A2A application on the security profile that you just created, and turn on Contact Control Panel access for that profile. Amazon Connect can’t hand the voice contact to Agentforce Voice with Real-Time Streaming until the profile allows the application. Don’t modify the standard Admin or Agent profiles.

1. To allow the application on the security profile, run this command.
    
    ```
    awscurl --service connect --region <REGION> -X POST \
      --header 'Content-Type: application/json' \
      --data '{
        "AllowedAIAgents": [
          {
            "Arn": "<APPLICATION_ARN>",
            "Type": "THIRD_PARTY"
          }
        ]
      }' \
      https://connect.<REGION>.amazonaws.com/security-profiles/<CONNECT_INSTANCE_ID>/<SECURITY_PROFILE_ID>
    ```
2. In the Connect admin site, open the profile.
3. Open its permissions.
4. Turn off **Show enabled only**.
5. Under the Contact Control Panel, turn on Access Contact Control Panel.
6. Save your changes.
    
    Don’t modify the standard Admin or Agent profiles for this integration.

Next, [Add Agentforce as the Voice Collaborator](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_add_voice_collaborator.htm&release=264.0.0&type=5 "Create an Amazon Q in Connect orchestration AI agent. This agent hands the live call to Agentforce Voice with Real-Time Streaming on the first turn. Point the agent at the A2A application that you registered. Let Agentforce speak to the caller in its own voice. Then associate the security profile that you created with this agent. Connect streams PCM audio at 8 kHz, 16 kHz, or 24 kHz.").