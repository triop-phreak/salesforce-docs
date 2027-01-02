---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca2057cb22f8d5a2cb000159c4d5b59a6265decc61925f3e9d440c8954bf4d55
title: Enable Push Notifications for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7271ea5d47c130041930c533f460dea2fe8f401df94b865555ecb8e65372e4a
products:
  - Marketing Cloud Engagement
---
# Enable Push Notifications for iOS

Configure your iOS app send push notifications.

1. Enable push notifications in your target’s **Capabilities** settings.
2. Set your `AppDelegate` class to adhere to the `UIApplicationDelegate` and `UNUserNotificationCenterDelegate` protocol.

   ```
class AppDelegate: UIApplicationDelegate, UNUserNotificationCenterDelegate
   ...
```

3. Extend the SDK configuration code to add support for push registration.

   ```swift
    // Mobile APP Messaging SDK: REQUIRED IMPLEMENTATION
    func configureSdk() -> Bool {

      // Enable logging for debugging early on. Debug level is not recommended for production apps, as significant data
      // about the SDK will be logged to the console.
      #if DEBUG
        SFMCSdk.setLogger(logLevel: .debug)
      #endif

      // Use the `PushFeatureConfigBuilder` to configure the Push Feature SDK. This gives you the maximum flexibility in SDK configuration.
      // The builder lets you configure the module parameters at runtime.

      let pushFeatureConfiguration = PushFeatureConfigBuilder()
        .setApplicationControlsBadging(true)
        .build()

      // Set the completion handler to take action when all modules initialization is completed.
      // Seting the completion handler is optional.

      let completionHandler: ((_ status: [ModuleInitStatus]) -> Void) = { [weak self] status in
        DispatchQueue.main.async {
          self?.handleSDKInitializationCompletion(status: status)
        }
      }

      SFMCSdk.initializeSdk(ConfigBuilder().setMAM(
        config: pushFeatureConfiguration).build(),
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
          // module initialization was cancelled (for example if the
          // re-configuration was triggered before initialization completed)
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
      //Location, and Inbox messages. In this example, the AppDelegate class adheres
      // to the URLHandlingDelegate protocol (see below).
      PushFeature.requestSdk { pushFeature in
        DispatchQueue.main.async {
          pushFeature?.setURLHandlingDelegate(self)
        }
      }
    }

    func application(
      _ application: UIApplication,
      didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
      self.configureSdk()
      return true
    }
   ```

   **note:** In this example, `setApplicationControlsBadging(true)` means that your app manages the badge count for push notifications. To have the SDK include push notifications in the badge count, pass `false`, which is the default. For more information, see [Manage the App Icon Badge on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_push_notifications_ios_badging.md).

4. Add the required `UIApplicationDelegate` protocol methods to support push registration to your `AppDelegate` class.

   ```swift
   // PushFeature SDK: REQUIRED IMPLEMENTATION
    func application(
      _ application: UIApplication,
      didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
    ) {
      // Save the device token
      PushFeature.requestSdk { pushFeature in
          pushFeature?.setDeviceToken(deviceToken)
      }
    }

    // Mobile App Messaging SDK: REQUIRED IMPLEMENTATION
    func application(
      _ application: UIApplication,
      didFailToRegisterForRemoteNotificationsWithError error: Error
    ) {
      // Log the error
      print(error)
    }

    // PushFeature SDK: REQUIRED IMPLEMENTATION
    /**
    This delegate method lets apps with the "remote-notification" background mode
    fetch data in response to an incoming remote notification.

    Call the fetchCompletionHandler as soon as you're finished performing that
    operation so the system can accurately estimate its power and data cost.

    This method is invoked even if the application was launched or resumed because
    of the remote notification. The delegate methods are invoked first.

    This behavior is in contrast to `application(_:didReceiveRemoteNotification:)`,
    which isn't called in those cases, and isn't invoked if this method is implemented.
    **/
    func application(
      _ application: UIApplication,
      didReceiveRemoteNotification userInfo: [AnyHashable: Any],
      fetchCompletionHandler completionHandler: @escaping (
        UIBackgroundFetchResult
      ) -> Void
    ) {
      PushFeature.requestSdk { pushFeature in
        pushFeature?.setNotificationUserInfo(userInfo)
      }

      completionHandler(.newData)
    }
   ```

5. Add the required `UNUserNotificationCenterDelegate` protocol methods to support push notifications to your `AppDelegate` class.

   ```swift
    /**
    The method is called on the delegate when the user responds to the notification
    by opening the application, dismissing the notification or choosing a
    UNNotificationAction. The delegate must be set before the application returns
    from applicationDidFinishLaunching:.
    **/
    func userNotificationCenter(
      _ center: UNUserNotificationCenter,
      didReceive response: UNNotificationResponse,
      withCompletionHandler completionHandler: @escaping () -> Void
    ) {
      // Required: Tell theSDK about the notification so that it begins to
      // collect analytics and process the notification for your app.
      PushFeature.requestSdk { pushFeature in
        pushFeature?.setNotificationResponse(response)
      }
      completionHandler()
    }

    /**
    The method is called on the delegate only if the application is in the
    foreground. If the method isn't implemented or the handler isn't called in a
    timely manner, then the notification isn't shown. The application can
    have the notification presented as a sound, badge, alert, or it can appear
    in the notification list. This decision should be based on whether the
    information in the notification is otherwise visible to the user.
    **/
    func userNotificationCenter(
      _ center: UNUserNotificationCenter,
      willPresent notification: UNNotification,
      withCompletionHandler completionHandler: @escaping (
        UNNotificationPresentationOptions
      ) -> Void
    ) {
      completionHandler(.alert)
    }
   ```
