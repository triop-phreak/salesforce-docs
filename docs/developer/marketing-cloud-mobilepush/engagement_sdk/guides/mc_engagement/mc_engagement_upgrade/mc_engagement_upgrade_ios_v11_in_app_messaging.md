---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fbe4e2d8f3abba8033dc6340459905d02c55af2cd6365629f28dff7a9f9ab82
title: In-App Messaging in iOS Apps That Use SDK Version 11
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v11_in_app_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v11_in_app_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ed3f6401ae98063dab9451c331949994b69fd98258a5529b76fc53da2077035
products:
  - Marketing Cloud Engagement
---
# In-App Messaging in iOS Apps That Use SDK Version 11

The processes for implementing and customizing in-app messaging have been updated in version 11 of the SDK. To upgrade your app to version 11 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v11.md). Then, use these code examples to update the in-app messaging code in your app.

## Optional Methods

To make your application a delegate of the SDK’s in-app messaging functionality, use `setEventDelegate`. This code example shows how to set the event delegate using version 11 of the SDK.

```swift
// adhere to the InAppMessageEventDelegate protocol in your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate
...
// somewhere in your implementation, set your class as the delegate of the SDK for In-App Message events
// this should be done early in your class’s initialization, if possible
InAppMessagingFeature.requestSdk { iam in
  iam?.setEventDelegate(self)
}
```

## Prevent or Delay Message Display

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

In version 11.0, the message ID is accessed directly via the InAppMessageDetails object within the delegate, and the display is triggered through the InAppMessagingFeature module. Use these methods:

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

## Customize Display

Use this code example to customize the font used in an in-app message.

```swift
InAppMessagingFeature.requestSdk { iam in
    iam?.setInAppMessageFont(name: "Zapfino")
}
```
