---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a313471beb1f8bab856420d647f8c87707614b7883b04415e850b2b0ba84846
title: Display Interactive Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_interactive_notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_interactive_notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04cf6d0ec2a8a9d2f3d93fa5c476b2fec50b5b96034f1f2b37e095edd5ba2814
products:
  - Marketing Cloud Engagement
---
# Display Interactive Notifications

Use interactive notifications to add buttons to push notifications from your mobile app. Marketing Cloud Engagement sends the category name for these interactive notifications in the message payload.

1. Set up interactive notifications for your app using the sample code below. Adapt it to your specific requirements.

   The sample code applies to the `AppDelegate.m` `didFinishLaunchingWithOptions` application delegate method and shows how to create a category named `Example`. When you send this category with the payload from Marketing Cloud Engagement, the message appears in the notification center with buttons for user interaction.

2. Examine the push notification’s payload in your push handler to check if your action triggered and your app performed the necessary response.
3. After setup, work with an admin to enable interactive notifications on the MobilePush Administration page.
   ![The MobilePush Administration page in the Marketing Cloud Engagement UI, showing the Interactive Notifications option enabled.](https://developer.salesforce.com/media/push-messaging/interactive-notification-marketer-setup.png)

Configure the SDK to create notification categories with custom actions. This code creates a category named `Example` with an action button. When Marketing Cloud Engagement sends a notification with this category, the notification displays with buttons that users can tap to trigger specific actions in your app.


**SDK v10+**


```swift
func configureSdk() -> Bool {

  // Enable logging for debugging early on. Debug level is not recommended for
  // production apps, because a large amount of data is logged to the console.

  #if DEBUG
    SFMCSdk.setLogger(logLevel: .debug)
  #endif

  // Use the `MarketingCloudSdkConfigBuilder` to configure the MarketingCloud
  // SDK. This gives you the maximum flexibility in SDK configuration.
  // The builder lets you configure the module parameters at runtime.

  let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(URL(string: appEndpoint)!)
    .setMid(mid)
    .setInboxEnabled(inbox)
    .setLocationEnabled(location)
    .setAnalyticsEnabled(pushAnalytics)
    .build()

  // Set the completion handler to take action when all modules initialization
  // is completed. Setting the completion handler is optional.

  let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
    DispatchQueue.main.async {
      self?.handleSDKInitializationCompletion(status: status)
    }
  }

  SFMCSdk.initializeSdk(
    ConfigBuilder().setEngagement(config: engagementConfiguration).build(),
    completion: completionHandler
  )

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
        setupEngagement()
      default:
        break
      }
    } else if moduleStatus.initStatus == .error {
      allSuccessful = false
      // module failed to initialize, check logs for more details
    } else if moduleStatus.initStatus == .cancelled {
      allSuccessful = false
      // module initialization was cancelled (for example due to
      // re-configuration triggered before init was completed)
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

func setupEngagement() {

  // Get the LocationDelegate to a class adhering to the protocol.
  // In this example, the AppDelegate class adheres to the protocol (see below)
  // and handles URLs passed back from the SDK.
  // For more information, see

  MarketingCloudSdk.requestSdk { mc in
      mc?.addTag("Hiking Supplies")
  }

  // Make sure to dispatch this to the main thread. UNUserNotificationCenter
  // causes the app to show UI elements.
  DispatchQueue.main.async {

    // Set the delegate if needed, request authorization. If you use a
    //delegate, set it here.
    UNUserNotificationCenter.current().delegate = self

    UNUserNotificationCenter.current().requestAuthorization(
      options: [.alert, .sound, .badge],
      completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
      if error == nil {
        (if granted == true {
          // If app is authorized to use notifications, request a
          //device token.
          DispatchQueue.main.async {
            UIApplication.shared.registerForRemoteNotifications()
          }

          // Support notification categories
          let exampleAction = UNNotificationAction(
            identifier: "App",
            title: "Example",
            options: []
          )
          let appCategory = UNNotificationCategory(
            identifier: "Example",
            actions: [exampleAction],
            intentIdentifiers: [] as? [String] ?? [String](),
            options: []
          )
          let categories = Set<AnyHashable>([appCategory])
          UNUserNotificationCenter.current().setNotificationCategories(
            categories as? Set<UNNotificationCategory> ?? Set<UNNotificationCategory>()
          )
        })
      }
    })
  }
}

func application(
  _ application: UIApplication,
  didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
  // Override point for customization after application launch.
  self.configureSdk()
  return true
}
```


**SDK v8**


```swift
func configureSdk() -> Bool {
  #if DEBUG
    SFMCSdk.setLogger(logLevel: .debug)
  #endif

  let mobilePushConfiguration = PushConfigBuilder(appId: appId)
    .setAccessToken(accessToken)
    .setMarketingCloudServerUrl(appEndpoint)
    .setMid(mid)
    .setInboxEnabled(inbox)
    .setLocationEnabled(location)
    .setAnalyticsEnabled(pushAnalytics)
    .build()

  let completionHandler: (OperationResult) -> () = { result in
    if result == .success {
      // This is a good place to set the contact key, tags, and attributes,
      // because we know the SDK is ready.
      self.setupMobilePush()
    } else {
      os_log("The SDK configuration failed. Current status: %@", result.rawValue)
    }
  }

  SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: mobilePushConfiguration, onCompletion: completionHandler).build())

  return true
}

func setupMobilePush() {

  SFMCSdk.identity.setProfileId("user@example.com")
  SFMCSdk.identity.setProfileAttributes([["FavoriteTeamName": "favoriteTeamName"]])
  SFMCSdk.requestPushSdk { mp in
    mp.addTag("Hiking Supplies")
  }

  DispatchQueue.main.async {

    // Set the delegate if needed. Then, ask if we're authorized - the delegate must be set here if used
    UNUserNotificationCenter.current().delegate = self

    UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge], completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
      if error == nil {
        if granted == true {
          // we are authorized to use notifications, request a device token for remote notifications
          DispatchQueue.main.async {
            UIApplication.shared.registerForRemoteNotifications()
          }

          // Support notification categories
          let exampleAction = UNNotificationAction(identifier: "App", title: "Example", options: [])
          let appCategory = UNNotificationCategory(identifier: "Example", actions: [exampleAction], intentIdentifiers: [] as? [String] ?? [String](), options: [])
          let categories = Set<AnyHashable>([appCategory])
          UNUserNotificationCenter.current().setNotificationCategories(categories as? Set<UNNotificationCategory> ?? Set<UNNotificationCategory>())
        }
      }
    })
  }
}

// REQUIRED IMPLEMENTATION
func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
  return self.configureSdk()
}
```


**SDK v7**


```swift
func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {

    var error: NSError?
    let success: Bool = MarketingCloudSDK.sharedInstance().sfmc_configure(&error)
    if success == true {
        // The SDK has been fully configured and is ready for use!

        // Turn on logging for debugging.  Not recommended for production apps.
        MarketingCloudSDK.sharedInstance().sfmc_setDebugLoggingEnabled(true)

        // Great place for setting the contact key, tags and attributes since you know the SDK is setup and ready.
        MarketingCloudSDK.sharedInstance().sfmc_setContactKey("user@example.com")
        MarketingCloudSDK.sharedInstance().sfmc_addTag("Hiking Supplies")
        MarketingCloudSDK.sharedInstance().sfmc_setAttributeNamed("FavoriteTeamName", value: "favoriteTeamName")

        DispatchQueue.main.async {
            if #available(iOS 10.0, *) {
                // Set the delegate, if needed. Then, ask if we're authorized - the delegate must be set here if used
                UNUserNotificationCenter.current().delegate = self
                UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge], completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
                    if error == nil {
                        if granted == true {
                            // we are authorized to use notifications, request a device token for remote notifications
                            DispatchQueue.main.async {
                                UIApplication.shared.registerForRemoteNotifications()
                            }

                            // Support notification categories
                            let exampleAction = UNNotificationAction(identifier: "App", title: "Example", options: [])
                            let appCategory = UNNotificationCategory(identifier: "Example", actions: [exampleAction], intentIdentifiers: [] as? [String] ?? [String](), options: [])
                            let categories = Set<AnyHashable>([appCategory])
                            UNUserNotificationCenter.current().setNotificationCategories(categories as? Set<UNNotificationCategory> ?? Set<UNNotificationCategory>())
                        }
                    }
                })
            }
            else {
                let type: UIUserNotificationType = [UIUserNotificationType.badge, UIUserNotificationType.alert, UIUserNotificationType.sound]
                let setting = UIUserNotificationSettings(types: type, categories: nil)
                UIApplication.shared.registerUserNotificationSettings(setting)
                UIApplication.shared.registerForRemoteNotifications()
            }
        }
    }
    else {
        //  MarketingCloudSDK sfmc_configure failed
        if #available(iOS 10.0, *) {
            os_log("MarketingCloudSDK sfmc_configure failed with error = %@", error!)
        } else {
            // Fallback on earlier versions
            NSLog("MarketingCloudSDK sfmc_configure failed with error = %@", error!)
        }
    }

    return success
}
```



Next, configure your app to respond when a user taps an action button. Implement the `userNotificationCenter(_:didReceive:withCompletionHandler:)` method to detect which action the user selected and respond accordingly. Check the `actionIdentifier` to determine which button the user tapped, then execute code that corresponds to that action.


**SDK v10+**


```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // Tell the SDK about the notification
  PushFeature.requestSdk { pushFeature in
    pushFeature?.setNotificationResponse(response)
  }
  // Check your notification custom actions
  if (response.actionIdentifier == "App") {
    // Handle your notification’s custom action here
  }
}
```


**SDK v8.1**


```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  SFMCSdk.requestPushSdk { mp in
    mp.setNotificationRequest(response.notification.request)
  }
  // Check your notification custom actions
  if (response.actionIdentifier == "App") {
    // Handle your notification’s custom action here
  }
}
```


**SDK v8**


```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the SDK about the notification
  // See Step 5: Capture Notifications on Launch only for 8.0.x under Migrate to
  // Mobile Push SDK Version 8.x for iOS to capture the notification request.
  SFMCSdk.mp.setNotificationRequest(response.notification.request)

  // Check your notification custom actions
  if (response.actionIdentifier == "App") {
    // Handle your notification’s custom action here
  }
}
```


**SDK v7**


```swift
// The method is called on the delegate when the user responds to the
// notification by opening the app, dismissing the notification, or choosing a
// UNNotificationAction. Set the delegate before the app returns from
// applicationDidFinishLaunching:.
func userNotificationCenter(
  _ center: UNUserNotificationCenter,
  didReceive response: UNNotificationResponse,
  withCompletionHandler completionHandler: @escaping () -> Void
) {
  // tell the MarketingCloudSDK about the notification
  MarketingCloudSDK.sharedInstance().sfmc_setNotificationRequest(
    response.notification.request
  )
  // Check your notification custom actions
  if (response.actionIdentifier == "App") {
    // Handle your notification’s custom action here
  }
}
```


