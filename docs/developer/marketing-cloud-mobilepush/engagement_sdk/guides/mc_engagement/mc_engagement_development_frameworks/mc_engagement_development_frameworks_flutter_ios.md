---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3684cecfed38ada9cd87a2d622b88ee300d39f8c3b9a2eafbb478086e7195095
title: Configure the Flutter Plugin for iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_flutter_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_flutter_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 706dc72d0f34edbf0f7cfc318ddb9d4a40f1aa57dfe06e878bc79a2f59aadd00
products:
  - Marketing Cloud Engagement
---
# Configure the Flutter Plugin for iOS Apps

After you install and configure the Flutter plugin for the Salesforce Engagement SDK, configure the plugin to enable push support for the iOS platform.

**important:** For new Flutter integrations, use the [Flutter Unified Plugin Setup](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/flutter/flutter-setup.md), which works with both Marketing Cloud Engagement and Marketing Cloud Next.

This topic is intended for customers who use the Flutter plugin for Marketing Cloud Engagement.

## Prerequisites

Install the dependencies for the SDK. See [Integrate the SDK for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md).

Install the Flutter plugin. See [Marketing Cloud Flutter Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_flutter.md).

## Enable Push Notifications

Enable push notifications in the **Capabilities** settings for your target in Xcode.

![Enable Push](https://developer.salesforce.com/media/overview/enable-push-ios-apps.png)

## Update the `AppDelegate`

1. Navigate to the `YOUR_APP/ios` directory and open `Runner.xcworkspace`.

2. To configure the SDK and enable push, update `AppDelegate`.

<details>
    
<summary>View Swift code example</summary>

```swift
  //AppDelegate.swift

  import UIKit
  import Flutter
  // The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
  // separately or list it in your podfile.
  import SFMCSDK
  import MarketingCloudSDK

  func setupMobilePush() {
    // Make sure to dispatch this to the main thread, as UNUserNotificationCenter will
    // present UI.
    DispatchQueue.main.async {
      // Set the UNUserNotificationCenterDelegate to a class adhering to thie protocol.
      // In this exmple, the AppDelegate class adheres to the protocol (see below)
      // and handles Notification Center delegate methods from iOS.
      UNUserNotificationCenter.current().delegate = self

      // Request authorization from the user for push notification alerts.
      UNUserNotificationCenter.current().requestAuthorization(
        options: [.alert, .sound, .badge],
        completionHandler: {(_ granted: Bool, _ error: Error?) -> Void in
          if error == nil {
            if granted == true {
              // Your application may want to do something specific if the user has granted
              // authorization for the notification types specified; it would be done here.
            }
          }
        })

      // Your application should register for remote notifications each time your application
      // launches to make sure that the push token for silent push is updated, if necessary.

      // Registering in this manner doesn't mean that a user sees a notification. It only
      // means that the application receives a unique push token from iOS.
      UIApplication.shared.registerForRemoteNotifications()
    }
  }

  @UIApplicationMain
  @objc class AppDelegate: FlutterAppDelegate {

    // The appID, accessToken, and appEndpoint are required values for configuring the SDK. Obtain
    // these values from your app.
    let appID = YOUR_APP_ID
    let accessToken = YOUR_ACCESS_TOKEN
    let appEndpointURL = YOUR_APP_ENDPOINT
    let mid = YOUR_ACCOUNT_MID
    // Define the features your app uses.
    let analytics = true


    override func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        GeneratedPluginRegistrant.register(with: self)

            // Required: tell the MarketingCloudSDK about the notification. The SDK collects
            // analytics and processes the notification on behalf of your application.
            SFMCSdk.requestPushSdk { mp in
                mp.setNotificationResponse(response)
            }

        // rest of the didFinishLaunchingWithOptions method...
        return super.application(application, didFinishLaunchingWithOptions: launchOptions)
        }

        completionHandler(.alert)
  }
```

</details>

<details>
    
<summary>View Objective-C code example</summary>

```objc
  //AppDelegate.h

  #import <Flutter/Flutter.h>
  #import <UIKit/UIKit.h>
  #import <UserNotifications/UserNotifications.h>
  // The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
  // separately or list it in your podfile.
  #import <SFMCSDK/SFMCSDK.h>
  //Other imports...

  @interface AppDelegate : FlutterAppDelegate<UNUserNotificationCenterDelegate>

  @end

  //AppDelegate.m

  #import "AppDelegate.h"
  #import "GeneratedPluginRegistrant.h"
  #import <MarketingCloudSDK/MarketingCloudSDK.h>
  //Other imports...

  @implementation AppDelegate

  - (BOOL)application:(UIApplication *)application
      didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {

      //Flutter setup
      [GeneratedPluginRegistrant registerWithRegistry:self];
      // Override point for customization after application launch.

      // Use the Push Config Builder to configure the Mobile Push Module. This gives you the
      // maximum flexibility in SDK configuration. The builder lets you configure the module
      // parameters at runtime.
      PushConfigBuilder *pushConfigBuilder =
        [[PushConfigBuilder alloc] initWithAppId:@"{MC_APP_ID}"];
      [pushConfigBuilder setAccessToken:@"{MC_ACCESS_TOKEN}"];
      [pushConfigBuilder setMarketingCloudServerUrl:
        [NSURL URLWithString:@"{MC_APP_SERVER_URL}"]];
      [pushConfigBuilder setMid:@"MC_MID"];
      [pushConfigBuilder setAnalyticsEnabled:YES];


      // Once you’ve created the mobile push configuration, intialize the SDK.
      [SFMCSdk initializeSdk:[[[SFMCSdkConfigBuilder new]
        setPushWithConfig:[pushConfigBuilder build]
        onCompletion:^(SFMCSdkOperationResult result) {
          if (result == SFMCSdkOperationResultSuccess) {
              // module is fully configured and ready for use
              [self pushSetup];
          } else {
              NSLog(@"SFMC sdk configuration failed.");
          }
      }] build]];

      // rest of the didFinishLaunchingWithOptions method...
      return [super application:application didFinishLaunchingWithOptions:launchOptions];
  }

  - (void)pushSetup {
      // Make sure to dispatch this to the main thread, as UNUserNotificationCenter will
      // present UI.
      dispatch_async(dispatch_get_main_queue(), ^{
          // Set the UNUserNotificationCenterDelegate to a class adhering to thie protocol.
          // In this exmple, the AppDelegate class adheres to the protocol (see below)
          // and handles Notification Center delegate methods from iOS.
          [UNUserNotificationCenter currentNotificationCenter].delegate = self;

          // Your application should register for remote notifications each time your
          // application launches to make sure that the push token for silent push is updated,
          // if necessary.

          // Registering in this manner doesn’t mean that a user sees a notification. It only
          // means that the application will receive a unique push token from iOS.
          [[UIApplication sharedApplication] registerForRemoteNotifications];

          // Request authorization from the user for push notification alerts.
          [[UNUserNotificationCenter currentNotificationCenter]
          requestAuthorizationWithOptions:UNAuthorizationOptionAlert |
          UNAuthorizationOptionSound |
          UNAuthorizationOptionBadge
          completionHandler:^(BOOL granted, NSError *_Nullable error) {
              if (error == nil) {
                  if (granted == YES) {
                      // Your application may want to do something specific if the user has
                      // granted authorization for the notification types specified; it would be
                      // done here.
                      NSLog(@"User granted permission");
                  }
              }
          }];
      });
  }

  - (void)application:(UIApplication *)application
      didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken {
      [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
          [mp setDeviceToken:deviceToken];
      }];
  }

  - (void)application:(UIApplication *)application
      didFailToRegisterForRemoteNotificationsWithError:(NSError *)error {
      os_log_debug(OS_LOG_DEFAULT,
        "didFailToRegisterForRemoteNotificationsWithError = %@", error);
  }

  // The method will be called on the delegate when the user responded to the notification by
  // opening the application, dismissing the notification or choosing a UNNotificationAction.
  // The delegate must be set before the application returns from
  // applicationDidFinishLaunching:.
  - (void)userNotificationCenter:(UNUserNotificationCenter *)center
      didReceiveNotificationResponse:(UNNotificationResponse *)response
      withCompletionHandler:(void (^)(void))completionHandler {
      // tell the MarketingCloudSDK about the notification
      [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
          [mp setNotificationResponse:response];
      }];
      if (completionHandler != nil) {
          completionHandler();
      }
  }

  // The method will be called on the delegate only if the application is in the foreground.
  // If the method is not implemented or the handler is not called in a timely manner then the
  // notification will not be presented. The application can choose to have the notification
  // presented as a sound, badge, alert and/or in the notification list. This decision should
  // be based on whether the information in the notification is otherwise visible to the user.
  - (void)userNotificationCenter:(UNUserNotificationCenter *)center
      willPresentNotification:(UNNotification *)notification
      withCompletionHandler:
        (void (^)(UNNotificationPresentationOptions options))completionHandler {
      completionHandler(UNAuthorizationOptionSound | UNAuthorizationOptionAlert |
        UNAuthorizationOptionBadge);
  }

  /** This delegate method offers an opportunity for applications with the "remote-notification"
  background mode to fetch appropriate new data in response to an incoming remote notification.
  You should call the fetchCompletionHandler as soon as you’re finished performing that
  operation, so the system can accurately estimate its power and data cost.
  This method will be invoked even if the application was launched or resumed because of the
  remote notification. The respective delegate methods will be invoked first. Note that this
  behavior is in contrast to application:didReceiveRemoteNotification:, which is not called in
  those cases, and which will not be invoked if this method is implemented. **/
  - (void)application:(UIApplication *)application
      didReceiveRemoteNotification:(NSDictionary *)userInfo
      fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler {
      [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
          [mp setNotificationUserInfo:userInfo];
      }];
      completionHandler(UIBackgroundFetchResultNewData);
  }

  @end
```

## URL Handling

The SDK doesn’t automatically present URLs from these sources.

- CloudPages URLs from push notifications
- OpenDirect URLs from push notifications
- Action URLs from in-app messages

To handle URLs from push notifications, follow these steps.

1. [Set the `setURLHandlingDelegate`](#set-the-seturlhandlingdelegate).
2. [Implement the `URLHandlingDelegate`](#implement-the-urlhandlingdelegate).

### Set the `setURLHandlingDelegate`

To set the `URLHandlingDelegate`, update the `AppDelegate` as shown in this example.

<details>
    
<summary>View Swift code example</summary>

```swift
  func setupMobilePush() {
      // Set the URLHandlingDelegate to a class adhering to the protocol.
      // In this example, the AppDelegate class adheres to the protocol (see below)
      // and handles URLs passed back from the SDK.
      SFMCSdk.requestPushSdk { mp in
          mp.setURLHandlingDelegate(self)
      }

      ...
  }
```

</details>

<details>
    
<summary>View Objective-C code example</summary>

```objc
  // AppDelegate.h

  #import <Flutter/Flutter.h>
  #import <UIKit/UIKit.h>
  #import <UserNotifications/UserNotifications.h>
  // The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
  // separately or list it in your podfile.
  #import <SFMCSDK/SFMCSDK.h>

  //...

  // Implement the SFMCSdkURLHandlingDelegate delegate
  @interface AppDelegate : FlutterAppDelegate<UNUserNotificationCenterDelegate,
    SFMCSdkURLHandlingDelegate>

  @end


  // AppDelegate.m

  - (void)pushSetup {
      // AppDelegate adheres to the SFMCSdkURLHandlingDelegate protocol
      // and handles URLs passed back from the SDK in `sfmc_handleURL`.
      [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
          [mp setURLHandlingDelegate:self];
      }];

      //rest of pushSetup...
  }

```

</details>

### Implement the `URLHandlingDelegate`

Implement the `URLHandlingDelegate` in `AppDelegate`, as shown in this example.

<details>
    
<summary>View Swift code example</summary>

```swift
  // AppDelegate.swift

  //rest of AppDelegate.swift...

  // REQUIRED IMPLEMENTATION
  extension AppDelegate: URLHandlingDelegate {
      /**
       This method, if implemented, can be called when a Alert+CloudPage, Alert+OpenDirect,
       Alert+Inbox or Inbox message is processed by the SDK.
       Implementing this method allows the application to handle the URL from Marketing Cloud
       Engagement data.

       In versions of the SDK before version 6.0.0, the SDK automatically handled URLs and
       presented them using a SFSafariViewController.

       Because there are security risks inherent in URLs and web pages (such as Open Redirect
       vulnerabilities), the app that implements the Engagement SDK is now responsible for
       processing URLs. This reduces risk to the application by affording full control over
       processing, presentation and security to the application code itself.

       @param url value NSURL sent with the Location, CloudPage, OpenDirect or Inbox message
       @param type value NSInteger enumeration of the source type of this URL
       */
      func sfmc_handleURL(_ url: URL, type: String) {
          // Send the URL returned from the SDK to UIApplication to handle correctly.
          UIApplication.shared.open(url,
                                    options: [:],
                                    completionHandler: {
              (success) in
              print("Open \(url): \(success)")
          })
      }
  }
```

</details>

<details>
    
<summary>View Objective-C code example</summary>

```objc
  // AppDelegate.m

  //rest of AppDelegate.m...

  /**
   This method, if implemented, can be called when a Alert+CloudPage, Alert+OpenDirect,
   Alert+Inbox or Inbox message is processed by the SDK.
   Implementing this method allows the application to handle the URL from Marketing Cloud
   Engagement data.

   Versions of the SDK before version 6.0.0 handled URLs automatically and presented them using
   a SFSafariViewController.

   Because there are security risks inherent in URLs and web pages (such as Open Redirect
   vulnerabilities), the app that implements the SDK is now responsible for processing URLs.
   This change reduces risk to the application by affording full control over processing,
   presentation and security to the application code itself.

   @param url value NSURL sent with the Location, CloudPage, OpenDirect or Inbox message
   @param type value NSInteger enumeration of the source type of this URL
   */
  - (void)sfmc_handleURL:(NSURL * _Nonnull)url type:(NSString * _Nonnull)type {
      if ([[UIApplication sharedApplication] canOpenURL:url]) {
          [[UIApplication sharedApplication] openURL:url
            options:@{}
            completionHandler:^(BOOL success) {
              if (success) {
                  NSLog(@"url %@ opened successfully", url);
              } else {
                  NSLog(@"url %@ could not be opened", url);
              }
          }];
      }
  }

  //rest of AppDelegate.m...
```

</details>

## Enable Rich Notifications (Optional)

Rich notifications include images, videos, titles, subtitles, and mutable content. Mutable content can include personalization in the title, subtitle, or body of your message.

For implementation details, see [Send Rich Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_rich_notifications.md).

## Troubleshoot iOS Setup

If you encounter a cycle error in your Flutter Xcode project after adding a Notification Service Extension, follow these steps to fix it.

1. Navigate to `YOUR_APP_TARGET` in Xcode.
2. With your app target selected, go to the **Build Phases** tab.
3. Find **Embed Foundation Extension**.
4. Drag and position it above both **Thin Binary** and Embed Pods **Frameworks**.

Reordering the build phases resolves the cycle error.

## See Also

- [URL Handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_handle_urls.md)
- _Github_: [Flutter Plugin](https://github.com/salesforce-marketingcloud/sdk-flutter-plugin)
