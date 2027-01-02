---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 264cd8f7ec853bf5f99fbce609eedd73e89fd72a0da65dd48e5b3708ef1c8c73
title: Prevent or Delay Message Display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios_prevent_delay_display.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_prevent_delay_display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d43f9b1ae43f01fffb9a73c9ce87c66a7d021f2d0ea8d9d9d60ac3a8cf352775
products:
  - Marketing Cloud Engagement
---
# Prevent or Delay Message Display

Delay or prevent the display of an in-app message by using the [shouldShow](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessageeventdelegate.html) method. For example, you can choose to prevent an in-app message from displaying during the loading process, sign-in flow, and other situations. To prevent or delay message display, set the `shouldShow` method to return `false`.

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

You can capture in-app message data and use it to display the message later. For example, you can present the message after the user successfully signs in.


**SDK v11**


Use this code to show a captured message later in version 11 of the SDK for iOS.

Access the message ID in the `InAppMessageDetails` object within the delegate. Trigger the display through the `InAppMessagingFeature` module by using these methods:

- `message.id` (property of InAppMessageDetails)
- `showInAppMessage`

```swift
// if you've previously captured the messageId, you can show the In-App Message later
// (for instance, you've returned false from shouldShow(inAppMessage message: InAppMessageDetails) because
// your UI or application logic couldn't be interrupted)
if (self.showMessageId != nil) {
    InAppMessagingFeature.requestSdk { iam in
        iam?.showInAppMessage(messageId: self.showMessageId)
    }
}
```


**SDK v10**


Use this code to show a captured message later in version 10 of the SDK for iOS.

Use these methods:

- `sfmc_messageIdForMessage`
- `sfmc_showInAppMessage`

```swift
// If you previously captured the messageId, you can show the In-App Message
// later (for example, if you returned false from sfmc_shouldShowInAppMessage()
// because your UI or app logic couldn't be interrupted).
if (self.showMessageId != nil) {
  MarketingCloudSdk.requestSdk { mc in
    mc?.showInAppMessage(messageId: self.showMessageId)
  }
}
```


**SDK v8.1**


Use this code to show a captured message later in version 8.1 of the SDK for iOS.

```swift
// If you previously captured the messageId, you can show the In-App Message
// later (for example, if you returned false from sfmc_shouldShowInAppMessage()
// because your UI or app logic couldn't be interrupted).
if (self.showMessageId != nil) {
    SFMCSdk.requestPushSdk { mp in
      mp.showInAppMessage(messageId: self.showMessageId)
    }
}
```


**SDK v8.0**


Use this code to show a captured message later in version 8.0 of the SDK for iOS.

```swift
// If you previously captured the messageId, you can show the In-App Message
// later (for example, if you returned false from sfmc_shouldShowInAppMessage()
// because your UI or app logic couldn't be interrupted).
// Make sure the SDK is operational
if (self.showMessageId != nil) {
  SFMCSdk.mp.showInAppMessage(messageId: self.showMessageId)
}
```


**SDK v7**


Use this code to show a captured message later in version 7 of the SDK for iOS.

```swift
// if you've previously captured the messageId, you can show the In-App Message later
// (for instance, you've returned false from sfmc_shouldShowInAppMessage() because
// your UI or application logic couldn't be interrupted)
if (self.showMessageId != nil) {
  MarketingCloudSDK.sharedInstance().sfmc_show(inAppMessage: self.showMessageId)
}
```


