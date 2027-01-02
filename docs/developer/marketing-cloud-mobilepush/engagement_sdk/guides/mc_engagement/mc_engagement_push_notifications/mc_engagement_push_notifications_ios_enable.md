---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b2de7a41173d06efe0f1e1fa29f5c3b1888f8fd5949418d9872d255c7c92f3
title: Enable Push Notifications on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_enable.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_push_notifications_ios_enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd533af7fd131ed747be7a209ca6f75913f02dee79c853dc224ecc0787e8b252
products:
  - Marketing Cloud Engagement
---
# Enable Push Notifications on iOS

After you integrate and [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md), enable push notifications in your iOS app. This process involves enabling push capabilities in Xcode, implementing the required delegate protocols, and registering for remote notifications.

1. In Xcode, on the Signing & Capabilities tab for your app, enable push notifications.
2. Set your `AppDelegate` class to adhere to the `UIApplicationDelegate` and `UNUserNotificationCenterDelegate` protocol.

   ```swift
   class AppDelegate: UIApplicationDelegate, UNUserNotificationCenterDelegate
   ...
   ```

3. Extend the SDK configuration code to add support for push registration.

   <details>
     <summary>Code example for version 10 and later</summary>

   If your app uses version 10 or later of the SDK, use this code.

   ```swift
   // REQUIRED IMPLEMENTATION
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
       // Setting the completion handler is optional.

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

   </details>
   <details>
     <summary>Code example for version 8 and 9</summary>
     If your app uses version 8 or 9 of the SDK, use this code.

   ```swift
     // SDK: REQUIRED IMPLEMENTATION
     func configureSDK() {
       #if DEBUG
         SFMCSdk.setLogger(logLevel: .debug)
       #endif

       let mobilePushConfiguration = PushConfigBuilder(appId: appId)
         .setAccessToken(accessToken)
         .setMarketingCloudServerUrl(appEndpoint)
         .setMid(mid)
         .setInboxEnabled(inbox)
         .setLocationEnabled(location)
         .setAnalyticsEnabled(analytics)
         .build()

       let completionHandler: (OperationResult) -> () = { result in
         if result == .success {
           self.setupMobilePush()
         }
       }

       SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: mobilePushConfiguration, onCompletion: completionHandler).build())
     }

     func setupMobilePush() {

       // Set the MarketingCloudSDKURLHandlingDelegate to a class adhering to the protocol.
       // In this example, the AppDelegate class adheres to the protocol (see below)
       // and handles URLs passed back from the SDK.
       SFMCSdk.requestPushSdk { mp in
         mp.setURLHandlingDelegate(self)
       }

       // Make sure to dispatch this to the main thread, as UNUserNotificationCenter will present UI.
       DispatchQueue.main.async {
         // Set the UNUserNotificationCenterDelegate to a class adhering to the protocol.
         // In this example, the AppDelegate class adheres to the protocol (see below)
         // and handles Notification Center delegate methods from iOS.
         UNUserNotificationCenter.current().delegate = self

           // Request authorization from the user for push notification alerts.
           UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge], completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
             if error == nil {
               if granted == true {
                 // Your application may want to do something specific if the user has granted authorization
                 // for the notification types specified; it would be done here.
               }
             }
           })

           // In any case, your application should register for remote notifications *each time*
           // your application launches to ensure that the push token used by MobilePush (for silent push)
           // is updated if necessary.

           // Registering in this manner does *not* mean that a user will see a notification - it only means
           // that the application will receive a unique push token from iOS.
           UIApplication.shared.registerForRemoteNotifications()
       }
     }
   ```

   </details>
   <details>
   <summary>Code example for version 7</summary>
     This code example shows how to configure the version 7 of the SDK for iOS apps.

   ```swift
   func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {

       // ... SDK configuration setup

       var success = false

       do {
           try MarketingCloudSDK.sharedInstance().sfmc_configure(with:builder)
           success = true
       } catch let error as NSError {
           // Errors returned from configuration will be in the NSError parameter and can be used to determine
           // if you've implemented the SDK correctly.

           let configErrorString = String(format: "MarketingCloudSDK sfmc_configure failed with error = %@", error)
           print(configErrorString)
       }

       if success == true {
           // The SDK has been fully configured and is ready for use!

           // Enable logging for debugging. Not recommended for production apps, as significant data
           // about MobilePush will be logged to the console.
           #if DEBUG
           MarketingCloudSDK.sharedInstance().sfmc_setDebugLoggingEnabled(true)
           #endif

           // Set the MarketingCloudSDKURLHandlingDelegate to a class adhering to the protocol.
           // In this example, the AppDelegate class adheres to the protocol
           // and handles URLs passed back from the SDK.
           MarketingCloudSDK.sharedInstance().sfmc_setURLHandlingDelegate(self)

           // Make sure to dispatch this to the main thread, as UNUserNotificationCenter will present UI.
           DispatchQueue.main.async {
               if #available(iOS 10.0, *) {
                   // Set the UNUserNotificationCenterDelegate to a class adhering to thie protocol.
                   // In this exmple, the AppDelegate class adheres to the protocol (see below)
                   // and handles Notification Center delegate methods from iOS.
                   UNUserNotificationCenter.current().delegate = self

                   // Request authorization from the user for push notification alerts.
                   UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge], completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
                       if error == nil {
                           if granted == true {
                               // Your application may want to do something specific
                               // if the user has granted authorization for the
                               // notification types specified; it would be done here.
                               print(MarketingCloudSDK.sharedInstance().sfmc_deviceToken() ?? "error: no token - was UIApplication.shared.registerForRemoteNotifications() called?")
                           }
                       }
                   })
               }

               // In any case, your application should register for remote notifications *each time*
               // your application launches to ensure that the push token used by MobilePush (for silent push) is updated if necessary.

               // Registering in this manner does *not* mean that a user will see a notification,
               // it only means that the application will receive a unique push token from iOS.
               UIApplication.shared.registerForRemoteNotifications()
           }
       }

       return true
   }
   ```

     </details>

4. Add the required `UIApplicationDelegate` protocol methods to support push registration to your `AppDelegate` class.

   <details>
     <summary>Code example for version 10 and later</summary>

   If your app uses version 10 or later of the SDK, use this code.

   ```swift
   // PushFeature SDK: REQUIRED IMPLEMENTATION
   func application(_ application: UIApplication,
     didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
     PushFeature.requestSdk { pushFeature in
       pushFeature?.setDeviceToken(deviceToken)
     }
   }

   // PushFeature SDK: REQUIRED IMPLEMENTATION
   func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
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
     didReceiveRemoteNotification userInfo: [AnyHashable : Any],
     fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
       PushFeature.requestSdk { pushFeature in
         pushFeature?.setNotificationUserInfo(userInfo)
       }
     completionHandler(.newData)
   }
   ```

   </details>

   <details>
     <summary>Code example for version 8 and 9</summary>

   If your app uses version 8 or 9 of the SDK, use this code.

   ```swift
       // REQUIRED IMPLEMENTATION
       func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
           SFMCSdk.requestPushSdk { mp in
               mp.setDeviceToken(deviceToken)
           }
       }

       // REQUIRED IMPLEMENTATION
       func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
           print(error)
       }

       // REQUIRED IMPLEMENTATION
       /** This delegate method offers an opportunity for applications with the "remote-notification" background mode to fetch appropriate new data in response to an incoming remote notification.
       //You should call the fetchCompletionHandler as soon as you’re finished performing that operation,
       // so the system can accurately estimate its power and data cost.
       // This method will be invoked even if the application was launched or resumed because of the remote notification.
       // The respective delegate methods will be invoked first.
       // Note that this behavior is in contrast to application:didReceiveRemoteNotification:, which is not called in those cases, and which will not be invoked if this method is implemented. **/
       func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
           SFMCSdk.requestPushSdk { mp in
               mp.setNotificationUserInfo(userInfo)
           }
           completionHandler(.newData)
       }
   ```

   </details>

   <details>
     <summary>Code example for version 7</summary>

   If your app uses version 7 of the SDK, use this code.

   ```swift
       // REQUIRED IMPLEMENTATION
       func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
           MarketingCloudSDK.sharedInstance().sfmc_setDeviceToken(deviceToken)
       }

       // REQUIRED IMPLEMENTATION
       func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
           print(error)
       }

       // REQUIRED IMPLEMENTATION
       /** This delegate method offers an opportunity for applications with the "remote-notification" background mode to fetch appropriate new data in response to an incoming remote notification.
       //You should call the fetchCompletionHandler as soon as you’re finished performing that operation, so the system can accurately estimate its power and data cost.
       // This method will be invoked even if the application was launched or resumed because of the remote notification.
       // The respective delegate methods will be invoked first. Note that this behavior is in contrast to application:didReceiveRemoteNotification:, which is not called in those cases, and which will not be invoked if this method is implemented. **/
       func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
           MarketingCloudSDK.sharedInstance().sfmc_setNotificationUserInfo(userInfo)
           completionHandler(.newData)
       }
   ```

   </details>

5. Add the required `UNUserNotificationCenterDelegate` protocol methods to support push notifications to your `AppDelegate` class.

   <details>
     <summary>Code example for version 10 and later</summary>

   If your app uses version 10 or later of the SDK, use this code.

   ```swift
    /// The method is called on the delegate when the user responds to the notification
    /// by opening the application, dismissing the notification or choosing a
    /// UNNotificationAction. The delegate must be set before the application returns
    /// from applicationDidFinishLaunching:.
    /// *
    func userNotificationCenter(
    _ center: UNUserNotificationCenter,
    didReceive response: UNNotificationResponse,
    withCompletionHandler completionHandler: @escaping () -> Void
    ) {
    // Required: Tell the SDK about the notification so that it begins to
    // collect analytics and process the notification for your app.
    PushFeature.requestSdk { pushFeature in
        pushFeature?.setNotificationResponse(response)
    }
    completionHandler()
    }

    /// The method is called on the delegate only if the application is in the
    /// foreground. If the method isn't implemented or the handler isn't called in a
    /// timely manner, then the notification isn't shown. The application can
    /// have the notification presented as a sound, badge, alert, or it can appear
    /// in the notification list. This decision should be based on whether the
    /// information in the notification is otherwise visible to the user.
    /// *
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

   </details>

   <details>
     <summary>Code example for version 9</summary>

   If your app uses version 9 of the SDK, use this code.

   ```swift
   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate when the user responded to the notification by opening the application,
   // dismissing the notification or choosing a UNNotificationAction.
   // The delegate must be set before the application returns from applicationDidFinishLaunching:.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
       // Required: tell the MarketingCloudSDK about the notification. This will collect MobilePush analytics
       // and process the notification on behalf of your application.
       SFMCSdk.requestPushSdk { mp in
           mp.setNotificationResponse(response)
       }
       completionHandler()
   }

   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate only if the application is in the foreground.
   // If the method is not implemented or the handler is not called in a timely manner then the notification will not be presented.
   // The application can choose to have the notification presented as a sound, badge, alert and/or in the notification list.
   // This decision should be based on whether the information in the notification is otherwise visible to the user.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
       completionHandler(.alert)
   }
   ```

   </details>

   <details>
     <summary>Code example for version 8</summary>

   If your app uses version 8 of the SDK, use this code.

   ```swift
   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate when the user responded to the notification by opening the application,
   // dismissing the notification or choosing a UNNotificationAction.
   // The delegate must be set before the application returns from applicationDidFinishLaunching:.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
       // Required: tell the MarketingCloudSDK about the notification. This will collect MobilePush analytics
       // and process the notification on behalf of your application.
       SFMCSdk.requestPushSdk { mp in
           mp.setNotificationRequest(response.notification.request)
       }
       completionHandler()
   }

   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate only if the application is in the foreground.
   // If the method is not implemented or the handler is not called in a timely manner then the notification will not be presented.
   // The application can choose to have the notification presented as a sound, badge, alert and/or in the notification list.
   // This decision should be based on whether the information in the notification is otherwise visible to the user.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
       completionHandler(.alert)
   }
   ```

   </details>

   <details>
     <summary>Code example for version 7</summary>

   If your app uses version 7 of the SDK, use this code.

   ```swift
   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate when the user responded to the notification by opening the application,
   // dismissing the notification or choosing a UNNotificationAction.
   // The delegate must be set before the application returns from applicationDidFinishLaunching:.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
       // Required: Tell MarketingCloudSDK about the notification.
       // This will collect MobilePush analytics and process the notification on behalf of your application.
       MarketingCloudSDK.sharedInstance().sfmc_setNotificationRequest(response.notification.request)
       completionHandler()
   }

   // REQUIRED IMPLEMENTATION
   // The method will be called on the delegate only if the application is in the foreground.
   // If the method is not implemented or the handler is not called in a timely manner then the notification will not be presented.
   // The application can choose to have the notification presented as a sound, badge, alert and/or in the notification list.
   // This decision should be based on whether the information in the notification is otherwise visible to the user.
   @available(iOS 10.0, *)
   func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
       completionHandler(.alert)
   }
   ```

   </details>

**note:** The delegate methods in this procedure use Marketing Cloud SDK APIs to manage push notifications, contact registration, and analytics tracking. If you implement the delegate methods without calling the corresponding SDK methods, these features don’t work.
