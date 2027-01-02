---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa23084345c9671188d3605887c99636a17e203d4d145ab81efbe10419bffe68
title: AppDelegate Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-native-app-delegate.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-native-app-delegate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3bbf9946ee1ee4aee811e7d446f8b92b456fb7fba5c58a0ff0f2e14f2195f5d
products:
  - Mobile App
---
# AppDelegate Class

The `AppDelegate` class is the true entry point for an iOS app. In Mobile SDK template apps, `AppDelegate` implements a portion of the iOS `UIApplicationDelegate` interface. In a Mobile SDK Swift app with SwiftUI, `AppDelegate` performs these tasks:

- Initializes Mobile SDK through the `MobileSyncSDKManager` object
- Hands off control to `SceneDelegate` for Salesforce login and root view instantiation
- Optionally, registers your app for push notifications and sets up identity provider (IDP) functionality

## Initialization

In the `init()` method of `AppDelegate`, the `SalesforceManager` object initializes Mobile SDK. The following code shows the `init` method as implemented by the template app.

```swift
override
init()
{
    super.init()
    MobileSyncSDKManager.initializeSDK
}
```


After `init()` returns, iOS calls `application(*:didFinishLaunchingWithOptions:\_:)`. This call simply returns unless you’ve uncommented the line in it that registers your app for push notifications.

iOS next calls `application(_:configurationForConnecting:_:)` on `AppDelegate`. This method passes control to the `SceneDelegate` instance running on the UI thread. While `SceneDelegate` is launching the app’s UI, `AppDelegate` continues to call push notification protocol methods. These notifications culminate in a prompt that asks the customer to allow or deny notifications.

If the app is currently active in the background, on foregrounding iOS performs an abbreviated version of this initialization process.

## Initialization (Objective-C)



The following listing shows the `init` method as implemented by the template app. It is followed by a call to the `loginIfRequired:` method of `SalesforceSDKManager` in the `application:didFinishLaunchingWithOptions:` method.



```nolang
- (instancetype)init
{
    self = [super init];
    if (self) {
        [MobileSyncSDKManager initializeSDK];

        //App Setup for any changes to the current authenticated user

        [SFSDKAuthHelper registerBlockForCurrentUserChangeNotifications:^{
            [self resetViewState:^{
                [self setupRootViewController];
            }];
        }];
    }
    return self;
}
```


In the `init` method, the `SalesforceSDKManager` object

- Initializes Mobile SDK.
- Registers a block to handle user change notifications. This block configures the app to call your `setupRootViewController` method to reset the view for the new user.

In your `AppDelegate` class, implement `setupRootViewController` to display your app’s first screen after authentication. The `self.window` object must have a valid `rootViewController` by the time `application:didFinishLaunchingWithOptions:` completes. Here’s the Mobile SDK Objective-C template’s implementation.



```nolang
- (void)setupRootViewController
{
    RootViewController *rootVC =
        [[RootViewController alloc] initWithNibName:nil bundle:nil];
    UINavigationController *navVC =
        [[UINavigationController alloc] initWithRootViewController:rootVC];
    self.window.rootViewController = navVC;
}
```


## UIApplication Event Handlers

You can also use the `UIApplicationDelegate` protocol to implement `UIApplication` event handlers. Important event handlers that you might consider implementing or customizing include:

- application(\_:didFinishLaunchingWithOptions:)

  - : Called at the beginning of your app’s life-cycle. The template app implementation simply returns. Optionally, you can use this method to register the app for push notifications.

- applicationDidBecomeActive(\_:)

  - : Called after the application is foregrounded.

- application(\_:didRegisterForRemoteNotificationsWithDeviceToken:)

  - : Used for handling incoming push notifications from Salesforce. Follow the commented instructions and code in the template app’s stub implementations.



For a list of all `UIApplication` event handlers, see the [UIApplicationDelegate](https://developer.apple.com/documentation/uikit/uiapplicationdelegate) documentation.

**See Also**

- [Using Push Notifications in iOS](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using-ios.md)
