---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a4016e962ab8373ee5b1c709663d4f5d50c9c72afb4b52363d96ce19d8d18e9
title: Agentforce Voice in Mobile Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_voice_mobile_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_voice_mobile_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c1baa0cb1b18e6ea3d8f29edcf6037e544c57f6c0f80dd587d1b0f5908187ea
description: Agentforce Voice can be added to your iOS, Android, and React Native apps with the Agentforce Mobile SDK. Learn what you set up in Agentforce Studio and where to find the steps for each platform.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Voice in Mobile Apps

Agentforce Voice can be added to your iOS, Android, and React Native apps with the Agentforce Mobile SDK. Learn what you set up in Agentforce Studio and where to find the steps for each platform.

With Agentforce Voice in a mobile app, users tap a button and talk with an agent instead of typing. You create and configure the voice-enabled agent in Agentforce Studio. Then you turn on voice in your app with the Agentforce Mobile SDK.

Choose your platform   
| Platform | Agent types | Choose it when |
| --- | --- | --- |
| iOS | Service agents | You build a native iOS app and want the native experience. |
| Android | Service agents | You build a native Android app and want the native experience. |
| React Native | Employee agents and service agents | You want one codebase for iOS and Android, or your app already uses React Native. |

## Before You Begin

Create and configure a voice-enabled agent in Agentforce Studio. Voice settings, such as the voice persona and language, are set on the agent and apply to every channel the agent supports. See [Customize the Persona for Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_configure_voice_settings.htm&release=264.0.0&type=5 "Select a persona that you want your agent to use when talking to your customers. Consider the type of persona that is most suitable for your agent’s job or purpose.").

To enable voice for an Employee agent, add the [voice modality block](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.html#modality-block) to the agent. To create an Employee agent, see [Create an Agent from an Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&release=264.0.0&type=5 "Agentforce Employee agents help employees find information, complete tasks, and access personalized support across channels. Use Agentforce Employee agent templates to build agents that serve specific departmental needs, support role-based access, and scale securely across the organization. Unlike other agent templates, Employee agents are designed for internal employees, run in the logged-in user context, and you can assign each Employee agent to specific profiles or users.").

Service agents need a connection that handles calls. Choose one based on the support you need.

Service agent connections   
|   | Telephony connection | Enhanced Chat v2 |
| --- | --- | --- |
| Setup | Add a telephony connection to the agent. See [Choose Your Telephony Provider for Voice-Enabled Agents](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_telephony_overview.htm&release=264.0.0&type=5 "Route voice conversations to your voice-enabled Agentforce Service agents. Voice-enabled agents use Agentforce Voice features to provide the autonomous AI layer for your contact center. Agentforce Voice replaces static, hierarchical IVR logic with dynamic, intent-driven conversations."). | Add an Enhanced Chat v2 connection and set up a deployment with voice enabled. See [Connect an Agent to Enhanced Chat v2 in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.service_agent_deploy_enhanced_chat_v2.htm&release=264.0.0&type=5 "To connect an agent to Enhanced Chat v2 in the new Agentforce Builder, set up the Enhanced Chat v2 connection. Agentforce Builder creates the channel and Enhanced Chat v2 deployment for you. Set up Agentforce Voice for Enhanced Chat v2 so that users can switch between speech and text when they chat with an Agentforce Service agent."). |
| Human escalation | Not supported | Supported |
| Transcript logging | Not available | Available through Service Cloud |

## Set Up Voice in Your App

Each platform has its own setup steps in the Agentforce Mobile SDK developer guides. The guides cover installing the voice module, turning on voice, and starting a voice conversation.

Your app has to opt in to voice. On iOS, Android, and React Native, set the `enableVoice` feature flag to true in the SDK configuration. In React Native, for example, set `enableVoice: true` in the feature flags you pass to `AgentforceService.configure()`. The flag defaults to `false`.

- [Set Up Agentforce Voice for iOS](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-ios-voice.html)
- [Set Up Agentforce Voice for Android](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-android-voice.html)
- [Set Up Agentforce Voice for React Native](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-react-native-voice.html)

## What to Expect in Voice Mode

In voice mode, the agent responds out loud. The written response is hidden unless closed captions are on. Closed captions are off by default, so users turn them on to see the live transcript. Agent responses always appear in the standard chat view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If the written response is missing during a voice conversation, that's expected behavior when closed captions are off. It isn't a bug.