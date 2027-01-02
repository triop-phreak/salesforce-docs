---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbc34535cbf6b6314b0500a0810abc3b8f8259d938e037ec9a47178a3a1b0ca
title: AgentforceConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-configuration-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 483279c5c6322c9269336cf21d58711be55aeb87eb5e75d645163a5e2c81237e
products:
  - Agentforce
---
# AgentforceConfiguration

## Overview

Comprehensive configuration object that encapsulates all dependencies and settings required for Agentforce SDK initialization. It serves as the central configuration hub that brings together all the components needed to create a fully functional Agentforce integration.

## Declaration

```swift
struct AgentforceConfiguration
```

## Properties

| Property                      | Type                               | Required? | Description                                                                                                      |
| ----------------------------- | ---------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------- |
| user                          | User                               | Yes       | The current user context providing authentication state and user-specific settings                               |
| availableAgents               | [AgentInfo]?                       | No        | Optional list of available agents that can be used for conversation targeting                                    |
| agentforceCopier              | AgentforceCopying?                 | No        | Optional clipboard integration provider for copy-to-clipboard functionality                                      |
| enableDebugSettings           | Bool                               | No        | Development and debugging flag that enables additional diagnostic tools and settings (default: false)            |
| ignoreWelcomeMessage          | Bool                               | No        | Flag whether or not the welcome message should be ignored (default: false)                                       |
| forceConfigEndPoint           | String                             | Yes       | The primary Salesforce org endpoint URL used for service discovery and configuration                             |
| dataProvider                  | AgentforceDataProviding?           | No        | Optional custom data provider for Salesforce record and metadata access                                          |
| imageProvider                 | AgentforceImageProviding?          | No        | Optional custom image provider for loading and caching visual content                                            |
| instrumentationHandler        | AgentforceInstrumentationHandling? | No        | Optional instrumentation handler for analytics, performance monitoring, and event tracking                       |
| agentforceFeatureFlagSettings | AgentforceFeatureFlagSettings      | Yes       | Feature flag configuration controlling SDK behavior and experimental functionality                               |
| agentforceConnectionInfo      | AgentforceConnectionInfo?          | No        | Optional pre-configured connection information for Agentforce services                                           |
| salesforceNetwork             | SalesforceNetwork.Network?         | No        | Network abstraction layer providing HTTP communication capabilities                                              |
| salesforceNavigation          | SalesforceNavigation.Navigation?   | No        | Optional navigation handler for integrating with your application's navigation system                            |
| salesforceLogger              | SalesforceLogging.Logger?          | No        | Optional logging provider for SDK diagnostic and debugging information                                           |
| ttsVoiceProvider              | AgentforceReadbackHandler?         | No        | Optional text-to-speech provider for voice output capabilities                                                   |
| speechRecognizer              | AgentforceSpeechTranscriber?       | No        | Optional speech recognition provider for voice input capabilities. As of SDK 262.3, no default implementation is provided — set this only if you want SDK-managed speech-to-text; see [SpeechRecognizer](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/speech-recognizer-ios.md) |
| themeManager                  | AgentforceThemeManager             | No        | Optional base theme manager (default: AgentforceDefaultThemeManager()). This initializer argument is superseded, not deprecated; prefer `setTheming(_:)`. |
| themeOverrides                | AgentforceThemeOverrides?          | No        | Optional sparse bag of color, font, icon, and display-name token overrides. If this bag is non-empty, it wins over a simultaneously supplied custom manager for the branding merge. |
| serviceApiURL                 | String?                            | No        | The service API URL for service agent configurations                                                             |

## Methods

| Method | Signature                                                                                                                                                                                                                                                                                                                                              | Description                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `init` | `init(user:availableAgents:agentforceCopier:enableDebugSettings:ignoreWelcomeMessage:forceConfigEndpoint:dataProvider:imageProvider:instrumentationHandler:agentforceFeatureFlagSettings:agentforceConnectionInfo:salesforceNetwork:salesforceNavigation:salesforceLogger:ttsVoiceProvider:speechRecognizer:themeManager:themeOverrides:serviceApiURL:)` | Creates a comprehensive Agentforce configuration with all available customization options |
| `setTheming` | `setTheming(_ theming: AgentforceTheming) -> AgentforceConfiguration` | Returns a configuration with exactly one explicit theming choice: `.default`, `.overrides`, or `.customManager` |

## Configuration Patterns

```swift
let config = AgentforceConfiguration(
    user: currentUser,
    forceConfigEndpoint: "https://myorg.salesforce.com",
    agentforceFeatureFlagSettings: defaultFlags,
    salesforceNetwork: networkManager,
    salesforceNavigation: navigationHandler
)
```

```swift
let config = AgentforceConfiguration(
    user: currentUser,
    forceConfigEndpoint: "https://myorg.salesforce.com",
    dataProvider: customDataProvider,
    imageProvider: customImageLoader,
    instrumentationHandler: analyticsHandler,
    agentforceFeatureFlagSettings: productionFlags,
    salesforceNetwork: networkManager,
    salesforceNavigation: navigationHandler,
    ttsVoiceProvider: voiceHandler,
    speechRecognizer: speechHandler
)
.setTheming(.customManager(customThemeManager))
```

```swift
let voiceFeatureFlags = AgentforceFeatureFlagSettings(
    enableVoice: true,
    shouldBlockMicrophone: false
)

let config = AgentforceConfiguration(
    user: currentUser,
    forceConfigEndpoint: "https://myorg.salesforce.com",
    agentforceFeatureFlagSettings: voiceFeatureFlags,
    salesforceNetwork: networkManager,
    ttsVoiceProvider: textToSpeechProvider,
    speechRecognizer: speechRecognitionProvider
)
```

## See also

- [Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guides/ios/agentforce-mobile-sdk-ios-branding-theming.md) — customize colors, fonts, icons, display names, and dimensions with `setTheming(_:)`
- [Migration to `setTheming(_:)`](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guides/ios/agentforce-mobile-sdk-ios-branding-theming.md#migrate-to-settheming) — replace older theme-manager configuration and client overloads
- [SpeechRecognizer](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/speech-recognizer-ios.md) and [Set Up Agentforce Voice for iOS](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guides/ios/agentforce-mobile-sdk-ios-voice.md#speech-to-text-for-chat-input-agentforcespeechtranscriber) — the `speechRecognizer` default was removed in SDK 262.3; see these pages for the removal notice and how to supply your own `AgentforceSpeechTranscriber`
