---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7d93f64121ca4a45fc4c0b7c7a4c754263f2270ae7cbf951927382558ae075e
title: Troubleshoot Multiple Push SDKs with Swizzling Enabled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_multiple_sdks_with_swizzling.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_multiple_sdks_with_swizzling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a050c38d83dc5753488c5c920203e66b3bab44217850e31c7614534bad887a05
products:
  - Marketing Cloud Engagement
---
# Troubleshoot Multiple Push SDKs with Swizzling Enabled

If Swizzling is enabled, implement the other push provider’s delegate methods first. When that's complete, implement the Salesforce Engagement SDK methods.

1.  Configure the SDK along with the other Push provider, as shown in these code examples.

    <details>
    <summary>Code example for iOS SDK v10 or later:</summary>

    ```swift
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        if let options = launchOptions, let notification = options[UIApplication.LaunchOptionsKey.remoteNotification] as? [AnyHashable: Any] {
            self.notificationUserInfo = notification
        }

        FirebaseApp.configure()
        Messaging.messaging().delegate = self
        self.configureSdk()

        if #available(iOS 10.0, *) {
            UNUserNotificationCenter.current().delegate = self

            let authOptions: UNAuthorizationOptions = [.alert, .badge, .sound]
            UNUserNotificationCenter.current().requestAuthorization(
                options: authOptions,
                completionHandler: { _, _ in }
            )
        } else {
            let settings: UIUserNotificationSettings =
            UIUserNotificationSettings(types: [.alert, .badge, .sound], categories: nil)
            application.registerUserNotificationSettings(settings)
        }
        application.registerForRemoteNotifications()

        return true

    }

    @discardableResult
    func configureSdk() -> Bool {
    let appID = "<your appID here>"
    let accessToken = "<your accessToken here>"
    let appEndpointURL = "<your appEndpoint here>"
    let mid = "<your account MID here>"

    #if DEBUG
    SFMCSdk.setLogger(logLevel: .debug)
    #endif

        let appEndpoint = URL(string: appEndpointURL)!

        var configBuilder = ConfigBuilder()

        let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: appID)
            .setAccessToken(accessToken)
            .setMarketingCloudServerUrl(URL(string: appEndpointURL)!)
            .setMid(mid)
            .setInboxEnabled(true)
            .setLocationEnabled(true)
            .setAnalyticsEnabled(true)
            .build()

        configBuilder = configBuilder
            .setEngagement(config: engagementConfiguration)

        let pushFeatureConfiguration = PushFeatureConfigBuilder()
            .setApplicationControlsBadging(true)
            .build()

        configBuilder = configBuilder
            .setPushFeature(config: pushFeatureConfiguration)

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

    </details>

    <details>
    <summary>Code example for iOS SDK v8:</summary>

    ```swift
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        if let options = launchOptions, let notification = options[UIApplication.LaunchOptionsKey.remoteNotification] as? [AnyHashable: Any] {
            self.notificationUserInfo = notification
        }

        FirebaseApp.configure()
        Messaging.messaging().delegate = self
        self.configureSFMCSdk()

        if #available(iOS 10.0, *) {
            UNUserNotificationCenter.current().delegate = self

            let authOptions: UNAuthorizationOptions = [.alert, .badge, .sound]
            UNUserNotificationCenter.current().requestAuthorization(
                options: authOptions,
                completionHandler: { _, _ in }
            )
        } else {
            let settings: UIUserNotificationSettings =
            UIUserNotificationSettings(types: [.alert, .badge, .sound], categories: nil)
            application.registerUserNotificationSettings(settings)
        }
        application.registerForRemoteNotifications()

        return true
    }

    @discardableResult
    func configureSFMCSdk() -> Bool {
        let appID = "<your appID here>"
        let accessToken = "<your accessToken here>"
        let appEndpointURL = "<your appEndpoint here>"
        let mid = "<your account MID here>"

    #if DEBUG
        SFMCSdk.setLogger(logLevel: .debug)
    #endif

        let appEndpoint = URL(string: appEndpointURL)!

        let mobilePushConfiguration = PushConfigBuilder(appId: appID)
            .setAccessToken(accessToken)
            .setMarketingCloudServerUrl(appEndpoint)
            .setMid(mid)
            .setInboxEnabled(true) // enable if needed by your application
            .setLocationEnabled(true) // enable if needed by your application
            .setAnalyticsEnabled(true) // enable if needed by your application
            .build()

        let completionHandler: (OperationResult) -> () = { result in
            if result == .success {
                self.setupMobilePush()
            } else if result == .error {
            } else if result == .cancelled {
            } else if result == .timeout {
            }
        }

        SFMCSdk.initializeSdk(ConfigBuilder().setPush(config: mobilePushConfiguration, onCompletion: completionHandler).build())

        return true
    ```

    </details>

2.  Configure the SDK to set the device token, as shown in these code examples.

    <details>
    <summary>Code example for iOS SDK v10 or later:</summary>

    ```swift
    // MARK: FireBaseMessaging Delegate
    /**
    Set deviceToken to MarketingCloudSDK in the FCM delegate method when Swizzling is enabled.
    DeviceToken must be set MANDATORILY to MarketingCloudSDK using`SFMCSdk.mp.setDeviceToken` API for Push notifications to be received through Mobile Push.
    */
    extension AppDelegate : MessagingDelegate {
        func messaging(_ messaging: Messaging, didReceiveRegistrationToken fcmToken: String?) {
            print("FCM Token", fcmToken ?? "")

            PushFeature.requestSdk { pushFeature in
                print("SDK is operational")
                if let apnsToken = messaging.apnsToken {
                    print("Setting APNs token in MarketingCloudSDK")
                    pushFeature?.setDeviceToken(apnsToken)
                } else {
                    print("fcm token is null")
                }
                print("SDK is not yet operational")
            }
        }
    }
    ```

    </details>

    <details>
    <summary>Code example for iOS SDK v8:</summary>
        
    ```swift
    // MARK: FireBaseMessaging Delegate
    /**
    Set deviceToken to MarketingCloudSDK in the FCM delegate method when Swizzling is enabled.
    DeviceToken must be set MANDATORILY to MarketingCloudSDK using`SFMCSdk.mp.setDeviceToken` API for Push notifications to be received through Mobile Push.
    */
    extension AppDelegate : MessagingDelegate {
        func messaging(_ messaging: Messaging, didReceiveRegistrationToken fcmToken: String?) {
            print("FCM Token", fcmToken ?? "")

            SFMCSdk.requestPushSdk { mp in
                print("SDK is operational")
                if let apnsToken = messaging.apnsToken {
                    print("Setting APNs token in MarketingCloudSDK")
                    mp.setDeviceToken(apnsToken)
                } else {
                    print("fcm token is null")
                }
                print("SDK is not yet operational")
            }
        }

    }

    ```
    </details>
    ```

When Swizzling is enabled in the other push provider, respective delegate methods are intercepted. For example, when a push notification is received from Firebase, the payload received in the `didReceive` notification method for the `UNUserNotificationCenterDelegate` is altered to receive a `MessagingMessageInfo` object. Because the payload doesn’t match the format that the SDK expects, the message isn’t reported.

To handle this situation, implement the delegate methods described in these code examples.

<details>
    <summary>Code example for iOS SDK v10 or later:</summary>
    
    ```swift
    /* REQUIRED IMPLEMENTATION */
    func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
        PushFeature.requestSdk { pushFeature in
            pushFeature?.setNotificationUserInfo(userInfo)
        }
        completionHandler(.newData)
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
        PushFeature.requestSdk { pushFeature in
            pushFeature?.setNotificationResponse(response)
        }
        completionHandler()
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .list, .sound])
    }
    ```

</details>

<details>
    <summary>Code example for iOS SDK v8:</summary>

    ```swift
        /* REQUIRED IMPLEMENTATION */
        func application(_ application: UIApplication, didReceiveRemoteNotification userInfo: [AnyHashable : Any], fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void) {
            SFMCSdk.requestPushSdk { mp in
                mp.setNotificationUserInfo(userInfo)
            }
            completionHandler(.newData)
        }

        func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse, withCompletionHandler completionHandler: @escaping () -> Void) {
            SFMCSdk.requestPushSdk { mp in
                mp.setNotificationRequest(response.notification.request)
            }
            completionHandler()
        }

        func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification, withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
            completionHandler([.banner, .list, .sound])
        }
    ```

</details>

Notification messages from other providers appear in the device’s notification center. However, any action on the notification message from the SDK, such as URL handling or reporting, doesn’t work.

## See Also

- [Troubleshoot Multiple Push SDKs](mc_engagement_troubleshooting_ios_multiple_sdks.md)
- [Troubleshoot Multiple Push SDKs with Swizzling Disabled](mc_engagement_troubleshooting_ios_multiple_sdks_without_swizzling.md)
