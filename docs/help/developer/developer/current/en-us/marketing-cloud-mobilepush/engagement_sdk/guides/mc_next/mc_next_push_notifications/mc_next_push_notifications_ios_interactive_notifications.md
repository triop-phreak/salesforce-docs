---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b7864c987f115409c9567c8e6d31c46ec24aa8ea51f3b556a8eefca9fe1b0c0
title: Display Interactive Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_interactive_notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_interactive_notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6112adac49e2f12d5680d68f49b8faaf3d49c0f7bb415ea317522f380abde1a
products:
  - Marketing Cloud Engagement
---
# Display Interactive Notifications

Use interactive notifications to add buttons to push notifications from your mobile app.

This code example shows how to configure the SDK to display interactive notifications.

```swift
func configureSdk() -> Bool {

  // Enable logging for debugging early on. Debug level is not recommended for
  // production apps because a large amount of data is logged to the console.

  #if DEBUG
    SFMCSdk.setLogger(logLevel: .debug)
  #endif

  // Use the `PushFeatureConfigBuilder` to configure the Push Feature SDK. This
  // gives you the maximum flexibility in SDK configuration. The builder lets you
  //configure the module parameters at runtime.

  let pushFeatureConfiguration = PushFeatureConfigBuilder()
    .setApplicationControlsBadging(true)
    .build()

  // Set the completion handler to take action when all modules initialization
  // is completed. Setting the completion handler is optional.

  let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
    DispatchQueue.main.async {
      self?.handleSDKInitializationCompletion(status: status)
    }
  }

  SFMCSdk.initializeSdk(
    ConfigBuilder().setPushFeature(config: pushFeatureConfiguration).build(),
    completion: completionHandler)

  return true
}

// MARK: - SDK Initialization Completion Handler

private func handleSDKInitializationCompletion(status: [ModuleInitStatus]) {
  var allSuccessful = true

  for moduleStatus in status {
    print(
      "Module: \(moduleStatus.moduleName.rawValue), Status: \(moduleStatus.initStatus.rawValue)")

    if moduleStatus.initStatus == .success {
      // Handle successful initialization for each module
      switch moduleStatus.moduleName {
      case .pushFeature:
        setupPushFeature()
      default:
        break
      }
    } else if moduleStatus.initStatus == .error {
      allSuccessful = false
      // module failed to initialize, check logs for more details
    } else if moduleStatus.initStatus == .cancelled {
      allSuccessful = false
      // module initialization was cancelled
      // (for example if re-configuration was triggered before init completed)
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

func setupPushFeature() {
  // Set the URLHandlingDelegate to handle URLs from CloudPage, OpenDirect,
  // Location, and Inbox messages. In this example, the AppDelegate class adheres
  // to the URLHandlingDelegate protocol (see below).
  PushFeature.requestSdk { pushFeature in
    DispatchQueue.main.async {
      pushFeature?.setURLHandlingDelegate(self)
    }
  }

  // Make sure to dispatch this to the main thread, as UNUserNotificationCenter
  // will present UI.
  DispatchQueue.main.async {
    // Set the UNUserNotificationCenterDelegate to a class adhering to this protocol.
    // In this example, the AppDelegate class adheres to the protocol (see below)
    // and handles Notification Center delegate methods from iOS.
    UNUserNotificationCenter.current().delegate = self

    // Request authorization from the user for push notification alerts.
    UNUserNotificationCenter.current().requestAuthorization(
      options: [.alert, .sound, .badge],
      completionHandler: { (_ granted: Bool, _ error: Error?) -> Void in
        if error == nil {
          if granted == true {
            DispatchQueue.main.async {
              UIApplication.shared.registerForRemoteNotifications()
            }
            // Support notification categories
            let exampleAction = UNNotificationAction(
              identifier: "App", title: "Example", options: [])
            let appCategory = UNNotificationCategory(
              identifier: "Example", actions: [exampleAction],
              intentIdentifiers: [] as? [String] ?? [String](), options: [])
            let categories = Set<AnyHashable>([appCategory])
            UNUserNotificationCenter.current().setNotificationCategories(
              categories as? Set<UNNotificationCategory> ?? Set<UNNotificationCategory>())
          }
        }
      }
    )
  }
}

func application(
  _ application: UIApplication,
  didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
) -> Bool {
  self.configureSFMCSdk()
  return true
}

```

## Handle Actions

In your push handler, examine the push notification’s payload to see if your action is triggered and if your application performed the action, as shown in this code example.

```swift
// The method is called on the delegate when the user responds to the notification
// by opening the application, dismissing the notification, or choosing a
// UNNotificationAction. The delegate must be set before the application returns
//from applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setNotificationResponse(response)
  }
  // Check your notification custom actions
  if response.actionIdentifier == "App" {
    // Handle your notification’s custom action here
  }
}
```
