---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68cb7efc57d7ba5f8506f092157438b7bd1cc68339ec2d043e8e2a90e180c91f
title: Set an Event Delegate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_in-app_messages/mc_engagement_in-app_messages_ios_set_event_delegate.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_set_event_delegate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c3b89bce4623a9447b3b22621e6846ccebad5f79dab17e2cb0ffedcdaf7507
products:
  - Marketing Cloud Engagement
---
# Set an Event Delegate

Receive notifications about the in-app message display lifecycle by setting an event delegate. By implementing the event delegate, you can track when an in-app message is shown or closed, control whether an in-app message can be displayed based on your app’s state, and manage the view hierarchy for your app when an in-app message appears.

Make your application a delegate of the SDK’s in-app messaging functionality by using the `setEventDelegate` method. Set the delegate early in your class’s initialization to make sure that your app can respond to in-app message events.


**SDK v11**

Use this code to set the event delegate in version 11 of the SDK for iOS.

1. Add the `InAppMessageEventDelegate` protocol to your class declaration.
2. Set your class as the delegate of the SDK for in-app message events early in your class’s initialization.

```swift
// Add the InAppMessageEventDelegate protocol to your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate {

    override func viewDidLoad() {
        super.viewDidLoad()

        // Set your class as the delegate of the SDK for in-app message events
        InAppMessagingFeature.requestSdk { iam in
            iam?.setEventDelegate(self)
        }
    }
}
```


**SDK v10**

Use this code to set the event delegate in version 10 of the SDK for iOS.

1. Add the `InAppMessageEventDelegate` protocol to your class declaration.
2. Set your class as the delegate of the SDK for in-app message events early in your class’s initialization.

```swift
// Add the InAppMessageEventDelegate protocol to your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate {

    override func viewDidLoad() {
        super.viewDidLoad()

        // Set your class as the delegate of the SDK for in-app message events
        MarketingCloudSdk.requestSdk { mc in
            mc?.setEventDelegate(self)
        }
    }
}
```


**SDK v8.1**

Use this code to set the event delegate in version 8.1 of the SDK for iOS.

1. Add the `InAppMessageEventDelegate` protocol to your class declaration.
2. Set your class as the delegate of the SDK for in-app message events early in your class’s initialization.

```swift
// Add the InAppMessageEventDelegate protocol to your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate {

    override func viewDidLoad() {
        super.viewDidLoad()

        // Set your class as the delegate of the SDK for in-app message events
        SFMCSdk.requestPushSdk { mp in
            mp.setEventDelegate(self)
        }
    }
}
```


**SDK v8.0**


Use this code to set the event delegate in version 8.0 of the SDK for iOS.

1. Add the `InAppMessageEventDelegate` protocol to your class declaration.
2. Set your class as the delegate of the SDK for in-app message events after the SDK is initialized successfully and is operational.

```swift
// Add the InAppMessageEventDelegate protocol to your class declaration
class MyViewController: UIViewController, InAppMessageEventDelegate {

    override func viewDidLoad() {
        super.viewDidLoad()

        // Set your class as the delegate of the SDK for in-app message events
        // Make sure that the SDK is operational
        SFMCSdk.mp.setEventDelegate(self)
    }
}
```


**SDK v7**


Use this code to set the event delegate in version 7 of the SDK for iOS.

1. Add the `MarketingCloudSDKEventDelegate` protocol to your class declaration.
2. Set your class as the delegate of the SDK for in-app message events early in your class’s initialization.

```swift
// Add the MarketingCloudSDKEventDelegate protocol to your class declaration
class MyViewController: UIViewController, MarketingCloudSDKEventDelegate {

    override func viewDidLoad() {
        super.viewDidLoad()

        // Set your class as the delegate of the SDK for in-app message events
        MarketingCloudSDK.sharedInstance().sfmc_setEventDelegate(self)
    }
}
```



After you set the event delegate, implement the delegate methods to respond to in-app message events:

- [Track Message View States](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_track_view_states.md) - Respond when messages are shown or closed.
- [Prevent or Delay Message Display](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_in-app_messages_ios_prevent_delay_display.md) - Control when messages can be displayed.
