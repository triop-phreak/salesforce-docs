---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d720d97cf359f525d1766448816a00f05953e319a4c6a16980e1a6c11ff68a53
title: Configure the React Native Plugin for iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_development_frameworks/mc_engagement_development_frameworks_react_native_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_react_native_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 469bfe861892e8768f3d2df8311e2d935365f7c5d8df1b25ad50c1dd29b96b43
products:
  - Marketing Cloud Engagement
---
# Configure the React Native Plugin for iOS Apps

After you install and configure the React Native plugin, configure it to enable push notification support for the iOS platform.

**important:** For new react-native integrations, use the [React Native Unified Plugin Setup](https://developer.salesforce.com/docs/marketing/unified_modules/hybrid-frameworks/react-native/unified-react-native-setup.md).

This topic is intended for customers who use the React Native plugin for Marketing Cloud Engagement.

## Prerequisites

Before you configure the React Native plugin for iOS apps, make sure that the plugin is installed and configured for your app. See [Marketing Cloud React Native Plugin](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_development_frameworks_react_native.md).

## Enable Push Notifications In Your iOS App

To enable push notifications in your iOS app, follow these steps.

1. [Install the SDK pod](#install-the-sdk-pod)
2. [Enable and configure push notifications](#enable-and-configure-push-notifications)
3. [Enable rich notifications](#enable-rich-notifications)

### Install the SDK Pod

After you've installed the React Native plugin using [npm](https://www.npmjs.com/package/react-native-marketingcloudsdk) or [Yarn](https://yarnpkg.com/package/react-native-marketingcloudsdk), navigate to the `ios` directory and install the SDK pod.

```bash
// In your App, go to ios directory after installing plugin via npm or yarn.
cd ios
pod install
```

### Enable and Configure Push Notifications

1.  Enable push notifications in your target’s **Capabilities** settings in Xcode by clicking **+ Capability** and then selecting **Push Notifications**.

    ![Enabling push notifications](https://developer.salesforce.com/media/overview/enable-push-ios-apps.png)

2.  Set your `AppDelegate` class to adhere to the `UNUserNotificationCenterDelegate` and `SFMCSdkURLHandlingDelegate` protocols.

    ```c
    // Other imports...
    #import <UserNotifications/UserNotifications.h>
    #import <MarketingCloudSDK/MarketingCloudSDK.h>
    #import <SFMCSDK/SFMCSDK.h>

    @interface AppDelegate : RCTAppDelegate<UNUserNotificationCenterDelegate, SFMCSdkURLHandlingDelegate>
    ```

3.  Set up push notifications by updating `AppDelegate`.

    ```c
    @implementation AppDelegate

    - (BOOL)application:(UIApplication *)application
        didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {

        //RN setup
        self.moduleName = @"example";
        // You can add your custom initial props in the dictionary below.
        // They will be passed down to the ViewController used by React Native.
        self.initialProps = @{};

        // Configure the SFMC sdk ...
        PushConfigBuilder *pushConfigBuilder = [[PushConfigBuilder alloc] initWithAppId:@"{MC_APP_ID}"];
        [pushConfigBuilder setAccessToken:@"{MC_ACCESS_TOKEN}"];
        [pushConfigBuilder setMarketingCloudServerUrl:[NSURL URLWithString:@"{MC_APP_SERVER_URL}"]];
        [pushConfigBuilder setMid:@"MC_MID"];
        [pushConfigBuilder setAnalyticsEnabled:YES];

        [SFMCSdk initializeSdk:[[[SFMCSdkConfigBuilder new] setPushWithConfig:[pushConfigBuilder build] onCompletion:^(SFMCSdkOperationResult result) {
        if (result == SFMCSdkOperationResultSuccess) {
            [self pushSetup];
        } else {
            // SFMC sdk configuration failed.
            NSLog(@"SFMC sdk configuration failed.");
        }
        }] build]];

        // ... The rest of the didFinishLaunchingWithOptions method
        return [super application:application didFinishLaunchingWithOptions:launchOptions];
    }

    - (void)pushSetup {
        // AppDelegate adheres to the SFMCSdkURLHandlingDelegate protocol
        // and handles URLs passed back from the SDK in `sfmc_handleURL`.

        [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
            [mp setURLHandlingDelegate:self];
        }];

        dispatch_async(dispatch_get_main_queue(), ^{

        // set the UNUserNotificationCenter delegate - the delegate must be set here in
        // didFinishLaunchingWithOptions
        [UNUserNotificationCenter currentNotificationCenter].delegate = self;
        [[UIApplication sharedApplication] registerForRemoteNotifications];

        [[UNUserNotificationCenter currentNotificationCenter]
        requestAuthorizationWithOptions:UNAuthorizationOptionAlert |
        UNAuthorizationOptionSound |
        UNAuthorizationOptionBadge
        completionHandler:^(BOOL granted, NSError *_Nullable error) {
            if (error == nil) {
            if (granted == YES) {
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
        os_log_debug(OS_LOG_DEFAULT, "didFailToRegisterForRemoteNotificationsWithError = %@", error);
    }

    // The method will be called on the delegate when the user responded to the notification by opening
    // the application, dismissing the notification or choosing a UNNotificationAction. The delegate
    // must be set before the application returns from applicationDidFinishLaunching:.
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

    - (void)userNotificationCenter:(UNUserNotificationCenter *)center
        willPresentNotification:(UNNotification *)notification
            withCompletionHandler:
                (void (^)(UNNotificationPresentationOptions options))completionHandler {

        NSLog(@"User Info : %@", notification.request.content.userInfo);
        completionHandler(UNAuthorizationOptionSound | UNAuthorizationOptionAlert |
                        UNAuthorizationOptionBadge);
    }

    // This method is REQUIRED for correct functionality of the SDK.
    // This method will be called on the delegate when the application receives a silent push

    - (void)application:(UIApplication *)application
        didReceiveRemoteNotification:(NSDictionary *)userInfo
            fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler {

        [SFMCSdk requestPushSdk:^(id<PushInterface> _Nonnull mp) {
            [mp setNotificationUserInfo:userInfo];
        }];
        completionHandler(UIBackgroundFetchResultNewData);
    }

    //URL Handling
    - (void)sfmc_handleURL:(NSURL * _Nonnull)url type:(NSString * _Nonnull)type {
    if ([[UIApplication sharedApplication] canOpenURL:url]) {
        [[UIApplication sharedApplication] openURL:url options:@{} completionHandler:^(BOOL success) {
        if (success) {
            NSLog(@"url %@ opened successfully", url);
        } else {
            NSLog(@"url %@ could not be opened", url);
        }
        }];
     }
    }

    @end
    ```

### Enable Rich Notifications

Rich notifications include images, videos, titles and subtitles, and mutable content. Mutable content can include personalization in the title, subtitle, or body of your message. To enable rich notifications, create a notification service extension.

For implementation details, see [Send Rich Notifications](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_rich_notifications.md).

## URL Handling

The SDK doesn’t automatically present URLs from these sources.

- CloudPages URLs from push notifications.
- OpenDirect URLs from push notifications.
- Action URLs from in-app messages.

To handle URLs from push notifications in Android apps, use the code in this example.

```java
@Override
public void onCreate() {
    super.onCreate();

    SFMCSdk.configure((Context) this, SFMCSdkModuleConfig.build(builder -> {
        builder.setPushModuleConfig(MarketingCloudConfig.builder()
        .setApplicationId("{MC_APP_ID}")
        .setAccessToken("{MC_ACCESS_TOKEN}")
        .setSenderId("{FCM_SENDER_ID_FOR_MC_APP}")
        .setMarketingCloudServerUrl("{MC_APP_SERVER_URL}")
        .setNotificationCustomizationOptions(NotificationCustomizationOptions.create(R.drawable.ic_notification))
        .setAnalyticsEnabled(true)
        // Here we set the URL handler to present URLs from CloudPages, OpenDirect, and In-App Messages
        .setUrlHandler((context, s, s1) -> PendingIntent.getActivity(
            context,
            new Random().nextInt(),
            new Intent(Intent.ACTION_VIEW, Uri.parse(s)),
            PendingIntent.FLAG_UPDATE_CURRENT
        )).build(this));

        return null;
    }), initializationStatus -> {
        Log.e("TAG", "STATUS "+initializationStatus);
        if (initializationStatus.getStatus() == 1) {
            Log.e("TAG", "STATUS SUCCESS");
        }
        return null;
    });

    // The rest of the onCreate method
}
```

To handle URLs from push notifications in iOS apps, use the code in this example.

```
// AppDelegate.h ----

#import <MarketingCloudSDK/MarketingCloudSDK.h>
#import <SFMCSDK/SFMCSDK.h>

...

// Implement the SFMCSdkURLHandlingDelegate delegate
@interface AppDelegate : RCTAppDelegate<UNUserNotificationCenterDelegate, SFMCSdkURLHandlingDelegate>

// AppDelegate.mm ----

// This method is called after successfully initializing the SFMCSdk
- (void)pushSetup {
  dispatch_async(dispatch_get_main_queue(), ^{
    // Here we set the URL Handling delegate to present URLs from CloudPages, OpenDirect, and In-App Messages
    [[SFMCSdk mp] setURLHandlingDelegate:self];

    // Set UNUserNotificationCenter delegate, register for remote notifications, etc...
  });
}

// ...

// Implement the required delegate method to handle URLs
- (void)sfmc_handleURL:(NSURL * _Nonnull)url type:(NSString * _Nonnull)type {
    if ([[UIApplication sharedApplication] canOpenURL:url]) {
        [[UIApplication sharedApplication] openURL:url options:@{} completionHandler:^(BOOL success) {
            if (success) {
                NSLog(@"url %@ opened successfully", url);
            } else {
                NSLog(@"url %@ could not be opened", url);
            }
        }];
    }
}
```

## See Also

- [URL Handling](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_handle_urls.md)
