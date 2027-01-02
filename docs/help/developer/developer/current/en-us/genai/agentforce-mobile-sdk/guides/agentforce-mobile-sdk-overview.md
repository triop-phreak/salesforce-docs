---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d117299618d2de8cdeccb929fec9a363b425added5cac06086d79156b8d49da5
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/guides/agentforce-mobile-sdk-overview.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 270c9d185b1a16a208927c04b4c4e1d2a8d842cc1d444ce0fe5ca50eb08fba58
products:
  - Agentforce
---
# Overview

The Agentforce Mobile SDK empowers you to integrate Salesforce's feature-rich, trusted AI platform with your native iOS and Android mobile applications. By leveraging the Agentforce Mobile SDK, you can deliver cutting-edge, intelligent, and conversational AI experiences to your mobile users, enhancing engagement and providing seamless access to information and actions.

## What is Agentforce?

Agentforce is Salesforce's platform for building and deploying trusted AI agents. These agents can understand user requests, access relevant data, perform actions across Salesforce and external systems, and generate helpful, conversational responses. The Agentforce Mobile SDK acts as the bridge, allowing your mobile app to communicate directly with these sophisticated agents, bringing the power of generative AI and automated workflows to your users' fingertips.

## Why Use the Agentforce Mobile SDK?

Integrating the Agentforce Mobile SDK into your app offers several key advantages. It allows you to deliver advanced AI experiences that go beyond simple chatbots, providing users with truly agentic capabilities for complex task completion, personalized interactions, and access to generative AI features within your app's context.

The SDK offers flexible integration options to suit your needs:

- **Full UI:** Get up and running quickly by using the SDK's pre-built, customizable chat interface. This provides a rich, out-of-the-box conversational experience supporting text, voice, and multimodal inputs with minimal coding effort.
- **Custom UI:** For ultimate control, choose the headless experience to power your own custom user interface or to drive automated, agent-led processes in the background. You manage the conversational state and UI, while Agentforce handles the complex AI logic.

We suggest starting with the Full UI unless you need more granular control over the interface.

Multimodal input to the AI agent supports image and PDF attachments only. This limitation applies to attachments you send to the AI agent — it doesn't apply to files a human agent shares with you during a conversation handoff.

## Key Features

The Agentforce Mobile SDK provides comprehensive capabilities for mobile AI integration.

## **Core Features**

- **Conversational Intelligence:** Sophisticated Natural Language Understanding (NLU) to process user requests via text or voice.
- **Salesforce Actions:** Execute actions within Salesforce, such as creating records, updating fields, and running Apex classes, directly from the conversation.
- **Customizable UI:** When using the Full UI experience, you can customize the appearance of the chat interface to match your app's branding.
- **Custom Lightning Types on mobile:** Override CLT input and output with native SwiftUI or Jetpack Compose views in your third-party app by using the `lightningMobileGenAi` channel and an `AFMobileCustom/…` view provider. See [Custom Lightning Types on Mobile with the Agentforce Mobile SDK](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agent-sdk-mobile-custom-lightning-types.md).

## Platform Support

The Agentforce Mobile SDK provides native implementations for both mobile platforms:

- **iOS**: SwiftUI-based components with protocol-oriented architecture (iOS 17+)
- **Android**: Jetpack Compose UI components with modern Android architecture (API 29+)

## Next Steps

- **Configure an Agent**: Review [Before you Begin](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-before-you-begin.md) for information on setting up agents
- **iOS Developers**: Start with [iOS Quick Start](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/ios/agentforce-mobile-sdk-ios-quick-start.md) for 15-minute setup
- **Android Developers**: Start with [Android Quick Start](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/android/agentforce-mobile-sdk-android-quick-start.md) for 15-minute setup
- **API Reference**: See the [Agentforce Mobile SDK Reference](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/) for complete technical API details, component references, and platform-specific implementation guides
