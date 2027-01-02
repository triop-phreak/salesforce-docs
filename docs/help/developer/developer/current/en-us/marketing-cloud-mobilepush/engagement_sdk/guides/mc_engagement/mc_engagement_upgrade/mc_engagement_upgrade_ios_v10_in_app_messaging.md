---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13d7b28a0412a856ec3a5d5a41f80de22368e71d1ce0784daa53f514a756dd2e
title: In-App Messaging in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_in_app_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_in_app_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b175c2960266e008c9e1551aaef639b2e0174ed3a01ca17be202d43d5e5fd505
products:
  - Marketing Cloud Engagement
---
# In-App Messaging in iOS Apps That Use SDK Version 10

The processes for implementing and customizing in-app messaging have been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use these code examples to update the in-app messaging code in your app.

## Optional Methods

To make your application a delegate of the SDK’s in-app messaging functionality, use `setEventDelegate`. This code example shows how to set the event delegate using version 10 of the SDK.

```swift
// adhere to the InAppMessageEventDelegate protocol in your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate
...
// somewhere in your implementation, set your class as the delegate of the SDK for In-App Message events
// this should be done early in your class’s initialization, if possible
MarketingCloudSdk.requestSdk { mc in
  mc?.setEventDelegate(self)
}
```

## Delay Message Display

Use this code example to prevent or delay the display of an in-app message.

```swift
// If you previously captured the messageId, you can show the In-App Message
// later (for example, if you returned false from sfmc_shouldShowInAppMessage()
// because your UI or app logic couldn’t be interrupted).
if (self.showMessageId != nil) {
  MarketingCloudSdk.requestSdk { mc in
    mc?.showInAppMessage(messageId: self.showMessageId)
  }
}
```

## Customize Display

Use this code example to customize the font used in an in-app message.

```swift
MarketingCloudSdk.requestSdk { mc in
  mc?.setInAppMessage(fontName: "Zapfino")
}
```
