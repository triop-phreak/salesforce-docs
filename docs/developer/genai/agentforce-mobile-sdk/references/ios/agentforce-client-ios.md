---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbddfedb9d357826648d5995c6f5875c886969cc85eed5ce8cd92b5d8176b1ca
title: AgentforceClient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-client-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-client-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e233d1bb782be44eeed53a0ff9996d1f269b7149a3a446386a0db241066eab3
products:
  - Agentforce
---
# AgentforceClient

## Overview

The primary entry point and orchestrator for all Agentforce SDK functionality. It serves as the central coordinator that manages agent conversations, UI component creation, and service dependencies. It implements a comprehensive architecture that handles authentication, networking, theming, and extensibility through provider protocols.

## Declaration

```swift
class AgentforceClient
```

## Methods

| Method                                             | Signature                                                                                                              | Description                                                                                        |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `init`                                             | `init(mode:viewProvider:)`                                                                                             | Creates an Agentforce client. Supply authentication and theming through the configuration in `mode`. |
| Older initializer                                  | `init(mode:viewProvider:themeManager:)`                                                                                 | Older theme-manager overload; apply theming to the configuration with `setTheming(_:)` instead      |
| Older initializer                                  | `init(credentialProvider:mode:viewProvider:themeManager:)`                                                              | Older credential-provider and theme-manager overload; move authentication and theming into the configuration |
| startAgentforceConversation(forAgentId:sessionId:) | func startAgentforceConversation(forAgentId: String?, sessionId: String?) -> AgentConversation                         | Initiates a new conversation session with an Agentforce agent                                      |
| startAgentforceConversation(forESDeveloperName:)   | func startAgentforceConversation(forESDeveloperName: String) -> AgentConversation                                      | Initiates a new conversation session with a service agent using Einstein Service developer name    |
| getExistingAgentforceConversation                  | func getExistingAgentforceConversation(forAgentId: String, sessionId: String?) -> AgentConversation?                   | Gets an existing Agentforce conversation that matches the specified criteria                       |
| createAgentforceChatView                           | func createAgentforceChatView(conversation:delegate:showTopBar:onContainerClose:) throws -> AgentforceChatView         | Creates a fully-configured Agentforce chat interface for interactive dialogue                      |
| createAgentforceCard                               | func createAgentforceCard(chatView:launchChatView:) -> AgentforceCard                                                  | Creates a compact conversation summary card with follow-up interaction capabilities                |
| createAgentforceLauncher                           | func createAgentforceLauncher(chatView:launchChatView:) -> AgentforceLauncher                                          | Creates an Agentforce Launcher View                                                                |
| createAgentforceVoiceView                          | func createAgentforceVoiceView(conversation:voiceIcon:circleSizeRatio:onContainerClose:) throws -> AgentforceVoiceView | Creates an Agentforce Voice View for real-time voice interaction with visual feedback              |

## Usage Patterns

```swift
let client = AgentforceClient(
    mode: .fullConfig(myConfiguration),
    viewProvider: myViewProvider
)
```

```swift
// 1. Start conversation
let conversation = client.startAgentforceConversation(forAgentId: "agent123", sessionId: nil)

// 2. Create chat interface
let chatView = try client.createAgentforceChatView(
    conversation: conversation,
    delegate: myUIDelegate,
    onContainerClose: { /* handle close */ }
)

// 3. Create summary card (optional)
let card = client.createAgentforceCard(
    chatView: chatView,
    launchChatView: { /* handle launch */ }
)

// 4.
let voiceView = try client.createAgentforceVoiceView(
    conversation: conversation,
    circleSizeRatio: 0.4,
    onContainerClose: { /* close the voice view and open the associated chat view */ }
)
```
