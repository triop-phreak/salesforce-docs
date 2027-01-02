---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1007b454d27e2ae94107f1037b6e8d0f94fba0bb4e9a08e251b05f74a2d80bdd
title: Evergage Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/api-reference/Evergage.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f6f4747f6f85b7090270dd7ea66a5e74a410114b9e24a6d8ba5af8b975d793
products:
  - Salesforce Personalization
---
# Evergage Class Reference

| Inherits from | Declared in    |
| ------------- | -------------- |
| `NSObject`    | `EVGContext.h` |

## Overview

This class is primarily used to configure and start the Marketing Cloud Personalization iOS SDK.

Tracking user interactions should ideally be done from a `UIViewController`, see [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen) versus [`globalContext`](#globalcontext). To know more about the APIs, see [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md).

## Startup

If your app uses the UIKit scene-based lifecycle, startup stays in the `UIApplicationDelegate`. For details, see [UIKit Scene Lifecycle](https://developer.salesforce.com/docs/marketing/personalization/references/integration.md#uikit-scene-lifecycle).

As early as possible, ideally within `UIApplicationDelegate -willFinishLaunchingWithOptions:`, do the following.

1. Enable logging in `DEBUG` builds.
2. Determine if the user is a returning known or authenticated user. If so, set the [`userId`](#userid) as soon as the authenticated user ID is known, ideally before `start`.
3. Determine whether the user has consented to services. If yes, provide the app’s Personalization configuration and start Personalization using `startWithClientConfiguration:`, ideally before the user begins interacting with your app, as shown in the following examples.

```
// In AppDelegate.m
#import <Evergage/Evergage.h>

- (BOOL)application:(UIApplication *)application willFinishLaunchingWithOptions:(NSDictionary *)launchOptions {

    Evergage *evergage = [Evergage sharedInstance];

    #ifdef DEBUG
    evergage.logLevel = EVGLogLevelWarn;
    #endif

    // Recommended to set the authenticated user's ID as soon as known:
    evergage.userId = @"theAuthenticatedUserId";

    // If using Firebase Messaging, be sure to uncomment and do these before starting Evergage:
    // [FIRApp configure];
    // [FIRMessaging messaging].delegate = self; // Or whatever your delegate is

    // Start Evergage with your Evergage Configuration:
    [evergage startWithClientConfiguration:^(EVGClientConfigurationBuilder * _Nonnull builder) {
        builder.account = @"yourEvergageAccount";
        builder.dataset = @"yourEvergageDataset";
        builder.usePushNotifications = YES; // If you want to use Evergage push notification campaigns
    }];

    // ... existing code from your app starts here

    return YES;
}
```

```
// In AppDelegate.swift:
import Evergage

func application(_ application: UIApplication, willFinishLaunchingWithOptions launchOptions: [UIApplicationLaunchOptionsKey : Any]? = nil) -> Bool {

    let evergage = Evergage.sharedInstance()

    // For the DEBUG conditional to work in Swift, you must edit your project/target's Build Settings:
    // Expand "Other Swift Flags" and add "-DDEBUG" under Debug. Do not add to Release!
    #if DEBUG
    evergage.logLevel = EVGLogLevel.warn
    #endif

    // Recommended to set the authenticated user's ID as soon as known:
    evergage.userId = "theAuthenticatedUserId"

    // If using Firebase Messaging, be sure to uncomment and do these before starting Evergage:
    // FirebaseApp.configure()
    // Messaging.messaging().delegate = self // Or whatever your delegate is

    // Start Evergage with your Evergage Configuration:
    evergage.start { (clientConfigurationBuilder) in
        clientConfigurationBuilder.account = "yourEvergageAccount"
        clientConfigurationBuilder.dataset = "yourEvergageDataset"
        clientConfigurationBuilder.usePushNotifications = true // If you want to use Evergage push notification campaigns
    }

    // ... existing code from your app starts here

    return true
}
```

## User Info

To add information about the user, see [`userId`](#userid) and [`setUserAttribute:forName:`](#setuserattributeforname). In the examples above, setting the `userId` provides Personalization with the user’s authenticated ID. If the user’s ID is unknown at startup, you can set `userId` later to send the ID with subsequent events. Likewise, if your users belong to an account, see [`accountId`](#accountid) and [`setAccountAttribute:forName:`](#setaccountattributeforname).

## Testing

To manage test campaigns from the device, register the app's Personalization URL scheme. In a scene-based UIKit app, explicitly forward cold-launch and warm URLs to [`[Evergage(Swizzling) handleOpenURL:]`](Evergage-Swizzling.md#handleopenurl); in SwiftUI, forward URLs from `.onOpenURL`. Legacy UIKit apps use a `UIApplicationDelegate` URL callback. See the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md) guide for examples and the SDK version required for scene-based preview.

## Lifecycle

Once `startWithClientConfiguration:` has been called at app launch, the Personalization client will track user activity, send any applicable events to the Personalization server, and support campaigns in response. Personalization will monitor network availability and store events if necessary, sending them when the network becomes available again.

## Tracking Screens

The Personalization client supports automatically tracking `UIViewControllers` and dynamically mapping and re-mapping them to view actions using the Personalization UI. For more information, see [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md), [`UIViewController(Evergage)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.md), and [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md).

## Tracking Item Views and Activity

Personalization can track how the user views and interacts with articles, blogs and products which are collectively called items. Personalization understands the actions that are possible on these items (View, Comment, Purchase, etc.) and also how they relate to each other (categories, brands, keywords, etc.). For more information, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md) and [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md).

## Campaigns

Campaigns may be served in response to actions generated by the user interacting with the app:

- "In-App Message" campaigns are automatically handled by Personalization.
- "Push Notification" campaigns require APNS setup, and optionally Firebase. For more information , see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).
- Custom "Data" campaigns are handled by app-defined code. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and [`EVGCampaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaign.md).

## Startup Properties

### sharedInstance

The Personalization singleton instance.

```c
+ (nonnull instancetype)sharedInstance
```

**Return Value**

The Personalization singleton instance.

**Declared In**

Evergage.h

### startWithClientConfiguration:

Starts Personalization with the specified configuration.

```c
- (void)startWithClientConfiguration:(nonnull EVGClientConfigurationBlock)configurationBlock
```

Before calling `startWithClientConfiguration:`, the app should ensure that the user has actually consented to the services. We recommend calling `startWithClientConfiguration:` from `willFinishLaunchingWithOptions:`. For examples on how to do this, see the startup examples in the [Startup](#startup) section of this article. Once started, subsequent calls have no effect unless [`reset`](#reset) has been called due to an environment change.

**Parameters**

| Parameter            | Description                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `configurationBlock` | Client-specific Personalization configuration defined via `EVGClientConfigurationBuilder` |

**Availability**

1.3.0

**See Also**

- [`EVGClientConfigurationBuilder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBuilder.md)
- [`reset`](#reset)

**Declared In**

Evergage.h

### startWithEvergageAccountKey:dataset:

**warning:** Deprecated as of 1.3.0. Use [`startWithClientConfiguration:`](#startwithclientconfiguration) instead.

```c
- (void)startWithEvergageAccountKey:(nonnull NSString *)accountKey dataset:(nonnull NSString *)dataset
```

**Parameters**

| Parameter    | Description                                        |
| ------------ | -------------------------------------------------- |
| `accountKey` | Account within Personalization to use.             |
| `dataset`    | Dataset within the Personalization account to use. |

**See Also**

- [`startWithClientConfiguration:`](#startwithclientconfiguration)

**Declared In**

Evergage.h

## Server Config Loaded State

### isServerConfigLoaded

Returns `YES` when the SDK has started and successfully loaded its server configuration, which means that the events sent are campaign-eligible.

```c
@property (readonly, nonatomic) BOOL isServerConfigLoaded
```

You can call this property from any thread. However, for the check-and-observe pattern, perform the `isServerConfigLoaded` check and notification observation on the main thread in the same call frame. `EVGNotificationServerConfigLoaded` is posted synchronously on the main thread, and this pattern avoids a race window between the check and `addObserver:`.

This property resets to `NO` on [`reset`](#reset) or if the SDK is disabled by the server.

Observe that `EVGNotificationServerConfigLoaded` is notified when the server configuration is loaded.

**Availability**

1.5.0

**Declared In**

Evergage.h

## User Info Properties

### userId

The user’s authenticated ID. Setting this property is critical to correlate the same user’s activity across devices and platforms, and also makes it easier to find a user in Personalization.

```c
@property (nullable, atomic, copy) NSString *userId
```

**Discussion**

When the authenticated ID is `null`, Personalization identifies the user with a generated anonymous ID. See `anonymousId` for details, including how activity may be merged.

You may call this method with null to make the user anonymous again. At that point, all new activity will be attributed to the anonymous user, and push notifications can only be sent to the anonymous user (based off the anonymous activity). So after a simple log out, you may wish to continue to call this method with the previously-authenticated user ID, to continue to be able to send push notifications to the authenticated user (based off the authenticated activity) etc. You decide when the user becomes truly anonymous again.

Recommended to set this property:

- With the ID, when the user successfully authenticates (logs in).
- With the ID, on app launch as soon as possible, if the user is still authenticated, or previously authenticated but needs to log back in again. Personalization does not persist the ID across app restarts.
- With `nil`, when the app decides the user should be anonymous again. This may not be on logout - see note about anonymous activity above. Calling this method with `nil` will also set accountId to `nil`.

**See Also**

- [`@property anonymousId`](#anonymousid)

**Declared In**

Evergage.h

### anonymousId

The user’s anonymous ID, via `identifierForVendor`, which will be used if no authenticated ID is specified for the user via `userId`.

```c
@property (nullable, readonly) NSString *anonymousId
```

**Availability**

1.2.1

**Discussion**

May return `nil` if Personalization is disabled.

When a user transitions from anonymous to authenticated (via `userId`), the previous activity while anonymous will be merged into the authenticated user if **Merge Anonymous Users** is enabled in the Personalization UI.

This ID should be passed in SmartSearch requests if `userId` returns `nil`.

**See Also**

- [`@property userId`](#userid)

**Declared In**

Evergage.h

### accountId

The optional account this user belongs to. Set this property to track which of your accounts users belong to inside the Personalization dataset and account. If account is no longer applicable, it can be set to `nil`.

**note:** This is not the main Personalization account passed in to [`startWithClientConfiguration:`](#startwithclientconfiguration).

```c
@property (nullable, atomic, copy) NSString *accountId
```

**Declared In**

Evergage.h

### setUserAttribute:forName:

Sets an attribute (a name/value pair) on the user. The new value will be sent to the Personalization server with the next event.

```c
- (void)setUserAttribute:(nullable NSString *)attributeValue forName:(nonnull NSString *)attributeName
```

**Parameters**

| Parameter        | Description                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------- |
| `attributeValue` | The new value of the user attribute, which replaces any existing value. Set `nil` to clear. |
| `attributeName`  | The name for the user attribute.                                                            |

**Declared In**

Evergage.h

### setAccountAttribute:forName:

Sets an attribute (a name/value pair) on the account. The new value will be sent to the Personalization server with the next event.

```c
- (void)setAccountAttribute:(nullable NSString *)attributeValue forName:(nonnull NSString *)attributeName
```

**Parameters**

| Parameter        | Description                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| `attributeValue` | The new value of the account attribute, which replaces any existing value. Set `nil` to clear. |
| `attributeName`  | The name for the account attribute.                                                            |

**Declared In**

Evergage.h

## Tracking Non-Screen Actions

### globalContext

An [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) that is not an [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md) for tracking and personalization. To be used when an app can't use a [`UIViewController`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/UIViewController-Evergage.md) for each screen or page of the app.

```c
@property (nullable, readonly) EVGContext *globalContext
```

**Availability**

1.2.0

**Discussion**

`nil` if Personalization is disabled.

An app that can use a `UIViewController` for each screen or page of the app should instead use the [`EVGScreen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGScreen.md) returned by [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen), which automatically cleans up resources and stops timing/tracking on `UIViewController` disappear.

However, some apps might use a development framework that does not produce an accessible `UIViewController` per screen, or use a decoupled architecture where referencing individual `UIViewControllers` can be problematic/undesirable. In those scenarios, apps can choose to instead use this `globalContext`.

Using the `globalContext` means losing some cleanup/safety mechanisms the SDK automatically provides, and so you must manually do these operations, as applicable:

- Stop accumulating view time on an item.
  - After calling any of the [View APIs](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md#tracking-item-views), you’ll need to indicate when the item is no longer being viewed by calling the View API method again, supplying `nil` for the item parameter `viewItem:nil`.
- Remove the [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md) when its lifecycle should end.
  - After using [`[EVGContext setCampaignHandler:forTarget:]`](EVGContext.md#setcampaignhandlerfortarget), you'll need to indicate when the handler should be removed by calling it again, supplying `nil` for the handler parameter, such as `setCampaignHandler:nil forTarget:@"sameTargetUsedEarlier"`.
  - If the campaign handler concerns a particular screen or page of the app, it should be removed when the screen or page would be removed. Otherwise, the handler might contain strong references, preventing objects from being deallocated or released, and possibly even trying to handle a campaign which could result in crashes or unexpected behavior from UI-related objects being used beyond their expected lifecycle.

**See Also**

- [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen)

**Declared In**

Evergage.h

## Developer Utilities

### logLevel

Configures the threshold `EVGLogLevel` of messages to log. The SDK logs only messages at this level of severity or greater.

```c
@property EVGLogLevel logLevel
```

**Discussion**

Recommended to set only during development in `DEBUG` builds.

**Declared In**

Evergage.h

### reset

Resets the SDK so `startWithClientConfiguration:` can be called again with a different dataset, in order to support apps that change environments (production, demo, QA, etc) and want to change Personalization datasets as well.

```c
- (void)reset
```

**Discussion**

Reset will clear settings, unsent actions, held campaigns, test campaign settings, `allowDesignConnections`, `userId`, `accountId`, and unsent attributes.

Reset will keep existing campaign handlers, screen visibility, and items being viewed, since it would potentially be cumbersome/confusing to require once again setting handlers, potentially mocking `viewWillAppear` or re-navigating to screens, re-setting items being viewed, etc.

Ideally the app will avoid environment churn:

- On app launch, if the user must select/confirm the environment before using the app, consider delaying the call to `startWithClientConfiguration:` to when the environment is chosen and avoid calling reset.
- Otherwise, if the user can immediately use the app with the current environment, call `startWithClientConfiguration:` as normal with the corresponding dataset. And when the environment later changes, and a different Personalization dataset is desired, call reset as demonstrated below.

**Recommended Usage:**

```c
// If the app is changing to a different server environment and a different Personalization dataset is desired..

// Reset Personalization iOS SDK just before changing the environment:
Evergage *evergage = [Evergage sharedInstance];
[evergage reset];

// ... app changes server environment

// Start Personalization iOS SDK again with the dataset to use with the negitw environment:
// See Evergage class doc for full example code.
evergage.userId = ...;
[evergage startWithClientConfiguration:...];
```

**User Logout / Consent Revocation:**

Call `reset` when a user logs out or revokes consent. After `reset`, the SDK remains in a pre-start state: no device identifiers are read, no events are queued or sent until `startWithClientConfiguration:` is called again. This state protects against capturing events between sessions and ensures no identifiers or unsent events from the departing user persist into the next session.

```c
// On user logout or consent revocation:
Evergage *evergage = [Evergage sharedInstance];
[evergage reset];

// ... user is on login or consent screen; tracking calls during this window are dropped ...

// When a user is ready and consent has been obtained:
evergage.userId = newUserId;
[evergage startWithClientConfiguration:...];
```

**Declared In**

Evergage.h

### allowDesignConnections

**warning:** Deprecated as of 1.3.0. Instead use [`startWithClientConfiguration:`](#startwithclientconfiguration) with [`[EVGClientConfigurationBuilder useDesignMode]`](EVGClientConfigurationBuilder.md#usedesignmode).

```c
- (void)allowDesignConnections
```

**Discussion**

Recommended to use only during development in DEBUG builds.

**See Also**

- [`startWithClientConfiguration:`](#startwithclientconfiguration)
- [`[EVGClientConfigurationBuilder useDesignMode]`](EVGClientConfigurationBuilder.md#usedesignmode)

**Declared In**

Evergage.h
