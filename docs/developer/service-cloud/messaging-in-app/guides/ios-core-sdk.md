---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98f19d2e4e2f6c8e2b5b9957c5f1110e7d7179588a1c12d931d10ab01168594d
title: Build a Core SDK App for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-core-sdk.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-core-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ce50b53d42def93777bd483103f532cb6fbebefbfc74da3d256524bc6ffe9a
products:
  - Digital Engagement
---
# Build a Core SDK App for iOS

The Core SDK allows you to call all the necessary In-App Messaging APIs directly from your app. With the Core SDK, you’re in full control over the entire user experience—you tell the API when to send a message and the API tells you when a message is received.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|        |    ✅    |


If you want to use our ready-made user interface and user experience, use the [UI SDK](https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-ui-sdk.md) instead.

## Import the Framework

Import the framework wherever you’re using the SDK.

```
import SMIClientCore
```

## Create a Configuration

Create a [`Configuration`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/configuration/) instance. To create a configuration instance, you can point to the config file you previously downloaded from your org, or you can manually add the values from within this config file.

### OPTION 1: Configure Using the Config File

Once you've added the `config.json` file to your project, you can reference it from the code.

```
guard let configPath = Bundle.main.path(forResource: "configFile",
                                        ofType: "json") else {
  // TO DO: Handle error
  return
}

let configURL = URL(fileURLWithPath: configPath)
let config = Configuration(url: configURL)
```

**note:** To learn how to download the config file from your org, see [Configure an Enhanced In-App Chat Deployment](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_mobile.htm) in Salesforce Help. This file contains the Service API URL, the org ID, and the API name for the deployment. For example:

```
{
  "OrganizationId": "00ZZZ0000000Zzz",
  "DeveloperName": "MyMessagingForInAppDeployment",
  "Url": "https://zzzz.my.api.url.salesforce-scrt.com"
}
```


### OPTION 2: Configure Manually with Config Info

If you don't want to use the `config.json` file in your project, you can configure the SDK manually using the Service API URL, the org ID, and the API name for the deployment.

```
guard let serviceAPIURL = URL(string: "URL_TO_MY_SERVICE_API") else {
  // TO DO: Handle error
  return
}

let config = Configuration(serviceAPI: serviceAPIURL,
                               organizationId: "ORG_ID",
                               developerName: "API_NAME_OF_DEPLOYMENT")
```

## Get the Core Client Object

The [`CoreFactory`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/corefactory) class lets you create a [`CoreClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/coreclient) object.

```
// Create core client
let coreClient = CoreFactory.create(withConfig: config)
```

## Start the Core Instance

To receive messages and events, call `CoreClient.start()`.

```
// Start listening for events
coreClient.start()
```

## Create a Conversation Client

The [`CoreClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/coreclient) object lets you create a [`ConversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) object to start a conversation.

**tip:** This example creates a random UUID for the conversation ID. However, if you want this conversation to persist even after the app is restarted, be sure to use the same conversation ID. Also, if you want to see this same conversation across multiple devices, in addition to using the same conversation ID, turn on user verification, which is described in the _Enhance the Experience_ section.

**note:** Don't use user IDs or other IDs as the `ConversationID`. Conversation IDs establish a permanent link with a user and are only available to the user who created it. Using a different existing ID instead of a unique ID can result in access issues or errors while developing or testing your Enhanced Chat integration. To pass existing IDs required for your flow, [use the Pre-chat feature](https://help.salesforce.com/s/articleView?id=service.miaw_custom_prechat_2.htm).


```
let conversationID = UUID()
let conversationClient = coreClient.conversationClient(with: conversationID)
```

## Handle a Pre-Chat Form

In order to get the pre-chat fields before a conversation, call the `retrieveRemoteConfiguration` method from your [`CoreClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/coreclient) object. This method passes back an `SMIRemoteConfigurationCompletion` completion block that contains the array of pre-chat fields.

```
​​var preChatFields: [PreChatField]?

coreClient.retrieveRemoteConfiguration(completion: { remoteConfig, error in
  preChatFields = remoteConfig?.preChatFields
})
```

Each pre-chat field has the properties necessary for you to build your pre-chat form. After you present a pre-chat form to the user, fill in the `value` field for each pre-chat object. Then submit the pre-chat fields using the `submit(remoteConfig: )` method on the [`ConversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) object.

**important:** IMPORTANT: The `submit(preChatFields: )` method is deprecated in SDK version 1.4. If you want to use new features added in version 1.4 and later, submit pre-chat fields using the `submit(remoteConfig: )` method.

```
coreClient.retrieveRemoteConfiguration(completion: { remoteConfig, error in
  // Get the pre-chat fields from the remote config.
  if let preChatFields = remoteConfig?.preChatConfiguration?.first?.preChatFields {
      // Set the pre-chat values.
      for field in preChatFields {
          field.value = "Some value from user"
      }

    // You can choose to create the conversation when submitting
    // pre-chat values, otherwise the conversation will be started
    // after sending the first message.
    self.conversationClient?.submit(remoteConfig: remoteConfig, createConversationOnSubmit: true)
   }
})
```

To learn about hidden pre-chat fields, see [Hidden Pre-Chat for iOS](https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-pre-chat.md).

## Send Messages

Send a message with the [`ConversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) instance.

```
conversationClient.send(message: "It worked!")
```

**note:** If you see the `Exception Failed (417)` error on sending a message, it’s because you set the **Pre-Chat Display Frequency** to **Every Session** in the [Pre-Chat Settings](https://help.salesforce.com/s/articleView?id=service.miaw_custom_prechat_2.htm) and a new session is being created. To fix this, call the `submitRemoteConfiguration` method on the [`ConversationClient object`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) with your pre-chat values.

## Listen for Events

To listen for events (such as new incoming messages), implement a delegate.

Implement the [`CoreDelegate`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/coredelegate) protocol to listen for general messaging events or implement the [`ConversationClientDelegate`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclientdelegate) protocol to listen for messaging events related to a particular conversation. The conversation delegate (`ConversationClientDelegate`) gets all events for a specific conversation. The core delegate (`CoreDelegate`) gets events for every conversation. The core delegate also returns network connectivity events (`didChangeNetworkStatus`) and general error messages (`didError`).

**tip:** When you receive conversation entries from various event methods, they’re delivered as [`ConversationEntry`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationentry) objects. In addition to the `payload`, you can inspect the [`format`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationformattypes) (for example, `RichLink`) and the [`type`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationentrytypes) (for example, `Message`) when deciding how to process the message.

```
/* Implement this delegate to listen to
   ALL messaging events…
*/
class MyCoreDelegate : NSObject, CoreDelegate {

  // Received incoming conversation entries
  func core(_ core: CoreClient!,
            conversation: Conversation!,
            didReceiveEntries entries: [ConversationEntry]!,
            paged: Bool) {
    // TO DO: Handle event
  }

  // Message status has changed
  func core(_ core: CoreClient!,
            conversation: Conversation!,
            didUpdateEntries entries: [ConversationEntry]!) {
      // TO DO: Handle event
    }

  // Conversation was created
  func core(_ core: CoreClient!,
            didCreateConversation conversation: Conversation!) {
      // TO DO: Handle event
    }

  // Received a started typing event
  func core(_ core: CoreClient!,
            didReceiveTypingStartedEvent event: ConversationEntry!) {
      // TO DO: Handle event
  }

  // Received a stopped typing event
  func core(_ core: CoreClient!,
            didReceiveTypingStoppedEvent event: ConversationEntry!) {
      // TO DO: Handle event
  }

  // Network status has changed
  func core(_ core: CoreClient!,
            didChangeNetworkState state: NetworkConnectivityState!) {
      // TO DO: Handle event
  }

  // Received an error message
  func core(_ core: CoreClient!, didError error: Error!) {
    // TO DO: Handle an error condition!
  }
}
```

```
/* Implement this delegate to listen to events related
  to a specific conversation…
*/
class MyConversationDelegate: NSObject, ConversationClientDelegate {

  // Received conversation entries
  func client(_ client: ConversationClient!,
              didReceiveEntries entries: [ConversationEntry]!, paged: Bool) {
    // TO DO: Handle event
  }

  // Entries changed status
  func client(_ client: ConversationClient!,
              didUpdateEntries entries: [ConversationEntry]!) {
    // TO DO: Handle event
  }

  // Created a conversation
  func client(_ client: ConversationClient!,
              didCreateConversation conversation: Conversation!) {
    // TO DO: Handle event
  }

  // Received a started typing event
  func client(_ client: ConversationClient!,
              didReceiveTypingStartedEvent event: ConversationEntry!) {
    // TO DO: Handle event
  }

  // Received a stopped typing event
  func client(_ client: ConversationClient!,
              didReceiveTypingStoppedEvent event: ConversationEntry!) {
    // TO DO: Handle event
  }

  // Conversation error
  func client(_ client: ConversationClient!,
              didError error: Error!) {
    // TO DO: Handle event
  }
}
```

Use the `addDelegate` method on the [`CoreClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/coreclient) instance to add a core delegate. Use the `addDelegate` method on the [`ConversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) instance to add a conversation client delegate.

```
// Add a core delegate
let myCoreDelegate = MyCoreDelegate()
coreClient.addDelegate(delegate: myCoreDelegate)

// Add a conversation delegate
let myConversationDelegate = MyConversationDelegate()
conversationClient.addDelegate(delegate: myConversationDelegate)
```

## Handle Participant Roles

The [`Participant`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participant) protocol has a `role` field of type [`ParticipantRole`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participantrole). `Participant` maps to the `sender` field of the [`ConversationEntry`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationentry) protocol.

| Participant Role Type       | Description                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ParticipantRoleSystem`     | Set for [`ParticipantChangedOperation`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participantchangedoperation). The `participant` field on the [`ParticipantChangedOperation`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participantchangedoperation) protocol represents the participant whose role is being updated. |
| `ParticipantRoleUser`       | Set for all conversation entries sent by a user.                                                                                                                                                                                                                                                                                                                                                                               |
| `ParticipantRoleAgent`      | Set for all conversation entries sent by a rep.                                                                                                                                                                                                                                                                                                                                                                                |
| `ParticipantRoleChatbot`    | Set for all conversation entries sent by a chatbot.                                                                                                                                                                                                                                                                                                                                                                            |
| `ParticipantRoleRouter`     | Set for [`ParticipantChangedOperation`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participantchangedoperation). This role is ignored by the SDK UI experience.                                                                                                                                                                                                             |
| `ParticipantRoleSupervisor` | Set for [`ParticipantChangedOperation`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/participantchangedoperation) after a supervisor on a Salesforce org joins a conversation after the rep raises a flag seeking their input. This role is ignored by the SDK UI experience.                                                                                                 |

## Enhance the Experience

You can enhance your users' experience by adding push notifications, passing information to Salesforce about a verified user, sending hidden pre-chat fields, adjusting chat button visibility based on business hours, and more.


For enhanced features, see [Enhance the Experience for iOS](https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-enhance.md).

For more details about the Core SDK, see the [iOS Reference Documentation](https://salesforce-async-messaging.github.io/messaging-in-app-ios/).

## Sample App

For an example app, see the [Core SDK example in GitHub](https://github.com/Salesforce-Async-Messaging/messaging-in-app-ios/tree/master/examples/MessagingCoreExample).
