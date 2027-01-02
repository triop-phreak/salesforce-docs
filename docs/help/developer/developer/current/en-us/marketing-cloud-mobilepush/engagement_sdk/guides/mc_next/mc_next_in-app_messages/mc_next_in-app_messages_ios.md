---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca7b7ed3dfe4c27e787b6b1085b7c55c54714247913038dc42c2a7fa64e80e28
title: Implement In-App Messaging on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_in-app_messages/mc_next_in-app_messages_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_in-app_messages_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a267939d3664a6f6130f5b70f1b301a023f06253763618faecac79b956a6185
products:
  - Marketing Cloud Engagement
---
# Implement In-App Messaging on iOS

To use certain in-app messaging features, such as button actions, some SDK configurations are needed. The following sections describe these configurations.

## Enable In-App Module

To enable and configure In-App Messaging, extend the initialization code described in [Configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios_configure.md).
The code example shows how to enable the In-App module for the iOS SDK.

```swift

 func configureSdk() -> Bool {

     ...

     // InAppMessageFeatureConfiguration
     let iamFeatureConfiguration = InAppMessagingFeatureConfigBuilder()
         .setEventDelegate(self)
         .setURLHandlingDelegate(self)
         .setInAppMessageFont(name: "HelveticaNeue")
         .build()
     configBuilder = configBuilder
         .setInAppMessagingFeature(config: iamFeatureConfiguration)

     // Set the completion handler to take action when all modules initialization is completed.
     // Seting the completion handler is optional.

     let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
         DispatchQueue.main.async {
             self?.handleSDKInitializationCompletion(status: status)
         }
     }

     SFMCSdk.initializeSdk(configBuilder.build(), completion: completionHandler)

     return true
 }

 // MARK: - SDK Initialization Completion Handler

 private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
     var allSuccessful = true

     for moduleStatus in status {
         print("Module: \(moduleStatus.moduleName.rawValue), Status: \(moduleStatus.initStatus.rawValue)")

         if moduleStatus.initStatus == .success {
             // Handle successful initialization for each module
             switch moduleStatus.moduleName {
             case .engagement:
                 // Handle successful initialization for Marketing cloud module
             case .pushFeature:
                 // Handle successful initialization for Push Feature module
             case .inappMessagingFeature:
                 // Handle successful initialization for In-App Feature module
             default:
                 break
             }
         } else if moduleStatus.initStatus == .error {
             allSuccessful = false
             // module failed to initialize, check logs for more details
         } else if moduleStatus.initStatus == .cancelled {
             allSuccessful = false
             // module initialization was cancelled (for example due to re-confirguration triggered before init was completed)
         } else if moduleStatus.initStatus == .timeout {
             allSuccessful = false
             // module failed to initialize due to timeout, check logs for more details
         }
     }
     if allSuccessful {
         print("SDK initialization completed successfully")
     } else {
         print("SDK initialization completed with errors - check logs above")
     }
  }

```

## Required Methods for Button Actions

The SDK handles actions for `Notification Settings` and `Location Settings`, while actions for `Web URL` and `App URL` require that you implement [URL handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_handle_urls.md).

## Optional Methods

To control aspects of message display and to get information about the in-app message display lifecycle, use the SDK’s optional delegate functionality.

### setEventDelegate

To make your application a delegate of the SDK’s in-app messaging functionality, use `setEventDelegate`, as shown in these examples.

This code example shows how to set the event delegate using the SDK.

```
// adhere to the InAppMessageEventDelegate protocol in your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate
...
// somewhere in your implementation, set your class as the delegate of the SDK for In-App Message events
// this should be done early in your class’s initialization, if possible
InAppMessagingFeature.requestSdk { iam in
  iam?.setEventDelegate(self)
}
```

### didShow and didClose

The [didShow and didClose delegate methods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageeventdelegate.html) help you manage your app’s view state. In-app messages are shown as the top view controller in your app’s hierarchy. Your application must be able to respond to a view appearing or disappearing.

```
func didShow(inAppMessage message: InAppMessageDetails) {
    // message shown
}

func didClose(inAppMessage message: InAppMessageDetails, action: InAppMessageCloseAction) {
    // message closed
}
```

### Prevent or Delay Message Display

You can delay or prevent an in-app message’s display using the [shouldShow](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageeventdelegate.html) method. For example, you can choose to prevent an in-app message from displaying during the loading process, sign-in flow, and other situations. To prevent or delay message display, set the `shouldShow` method to return `false`.

```swift
func shouldShow(inAppMessage message: InAppMessageDetails) -> Bool {
    // using your app's logic, can this message be shown?
    if (self.messageCanBeShown) {
        return true
    }
    else {
        // capture the message id in the event
        self.showMessageId = message.id
    }
    return false
}
```

Furthermore, you can capture in-app message data and use it for displaying the specific message at a later time. For example, you can present the message after an end user has successfully signed in.

The message ID is accessed directly via the InAppMessageDetails object within the delegate, and the display is triggered through the InAppMessagingFeature module. Use these methods:

- `message.id` (property of InAppMessageDetails)
- `showInAppMessage`

```
// if you've previously captured the messageId, you can show the In-App Message later
// (for instance, you've returned false from shouldShow(inAppMessage message: InAppMessageDetails) because
// your UI or application logic couldn’t be interrupted)
if (self.showMessageId != nil) {
    InAppMessagingFeature.requestSdk { iam in
        iam?.showInAppMessage(messageId: self.showMessageId)
    }
}
```

### Configure Push Permission Authorization

When a Push Primer is displayed and the user taps the permission button, the SDK triggers the standard iOS notification authorization request.

To customize which permissions are requested (such as alerts, sounds, or badges), use the `setNotificationAuthorizationOptions` method during SDK initialization.

**note:** If you do not explicitly configure these options, the SDK defaults to requesting `.alert`, `.sound`, and `.badge`.

The code example shows how to configure push permission authorization for the iOS SDK.

```
func configureSdk() -> Bool {

    ...

    // InAppMessageFeatureConfiguration
    let iamFeatureConfiguration = InAppMessagingFeatureConfigBuilder()
        .setEventDelegate(self)
        .setURLHandlingDelegate(self)
        .setInAppMessageFont(name: "HelveticaNeue")
        .setNotificationAuthorizationOptions([.alert, .sound])
        .build()
    configBuilder = configBuilder
        .setInAppMessagingFeature(config: iamFeatureConfiguration)

    ...
}
```

### Customize Display

By default, in-app messages use your device’s system font. However, you can override the default font face to customize the appearance of an in-app message’s `title`, `body`, `button`, and `tertiary text` labels.

**note:** You can’t change the font size because it’s defined by the design of the message.

To set the display font, use the `setInAppMessageFont` method to pass the SDK a valid font name for the device’s installed fonts, or your app’s custom fonts.

```
InAppMessagingFeature.requestSdk { iam in
    iam?.setInAppMessageFont(name: "Zapfino")
}
```

If the font is invalid, the SDK returns `false` and reverts to using the system font.
