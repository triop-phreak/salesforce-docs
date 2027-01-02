---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60d644dbc62fa7d6b92a9e4491b2d0b96910d491891b8092faaa5b89ccc3c313
title: Build a Headless Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/guides/android/agentforce-mobile-sdk-android-headless.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-android-headless.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 890bdca5e45596baa470cc1833a9e5b60f8de04ea516e3a338f006a191201b52
products:
  - Agentforce
---
# Build a Headless Experience

This approach is for developers who want to build a completely custom UI or run agent interactions in the background. The `AgentforceService` handles the communication and state, emitting events via Kotlin Flows that your app uses to update its own UI or trigger logic.

## Instantiate AgentforceService

Use the `AgentforceServiceProvider` to create an `AgentforceService` instance for a specific agent.

```kotlin
import com.salesforce.android.agentforceservice.AgentforceServiceProvider
import com.salesforce.android.agentforceservice.AgentforceService

// Create the service provider with required dependencies
val serviceProvider = AgentforceServiceProvider(
    configurationLocale = Locale.getDefault(),
    domain = "https://your-domain.my.salesforce.com",
    network = MyAppNetwork(okHttpClient),
    credentialProvider = MyAppCredentialProvider(userSession),
    instrumentationHandler = myInstrumentationHandler, // Optional
    logger = myLogger // Optional
)

// Get the service for your specific agent
val agentId = "YOUR_AGENT_ID"
val agentforceService: AgentforceService = serviceProvider.getAgentforceService(agentId)
```

## Send Messages

To send a message to the agent programmatically, you can use a method like `sendUtterance` on your `AgentforceConversation` object:

```kotlin
// Example: Sending a message with an optional attachment
conversation.sendUtterance(
    utterance = "Hello, world!",
    attachment = null // or provide an AgentforceAttachment object
)
```

### Send an Attachment

To send an image with your message, create an `AgentforceAttachment.Image` from a `content://` URI that your app can read. For example, use `FileProvider.getUriForFile()` or a URI that the Android photo picker returns.

```kotlin
// Example: Sending an image from a FileProvider URI
val imageUri = FileProvider.getUriForFile(
    context,
    "${context.packageName}.fileprovider",
    imageFile
)

conversation.sendUtterance(
    utterance = "Here's the photo.",
    attachment = AgentforceAttachment.Image(
        AgentforceAttachment.AttachmentData(sourceUri = imageUri),
        "image/jpeg"
    )
)
```

In this example, the `FileProvider` authority must match the authority declared in your manifest, and `imageFile` must be in a path that your `FileProvider` configuration includes. The provider must also be able to resolve the MIME type of the file, even when you pass `image/jpeg` yourself.

The `sourceUri` must be a readable `content://` URI. A `file://` URI, such as the one that `Uri.fromFile()` returns, isn't supported.

If the SDK can't read the attachment, it skips the attachment, and the text of your message can still be sent. In SDK version 264.3 and later, the SDK reports `Attachment failed: <reason>` through the SDK logger and the `AgentforceSDK` Logcat tag. `sendUtterance` has no callback for attachment failures. Earlier versions, including 264.2.0, skip the attachment without reporting a reason. For details, see [AgentforceAttachment](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-attachment-android.html).

## Receive Messages

To receive messages from the agent, you can use the `conversationManager` property on the `AgentforceConversation` object:

```kotlin
// Example: Using conversationManager to send and receive messages
val responseChannel = conversation.conversationManager.sendMessage(
    inputRepresentation = ConversationInputRepresentation("Hello, world!"),
    agentforceAttachment = null, // Optional attachment
    file = null // Optional file
)
```

## Next Steps

- **Customization**: See [Branding and Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/guide/agentforce-mobile-sdk-android-branding-theming.md) for visual customization
