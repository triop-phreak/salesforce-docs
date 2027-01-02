---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a16f62606ce3ddfe5c8faa64cd2f9fd053351c3f2c88d7f502339982d40085
title: Evergage Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.2/api-reference/Evergage.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db01628d5e1e76a779fcac1a1fa8a32ed647c518f2a44aa9cbb8c78788cd4e5e
products:
  - Salesforce Personalization
---
# Evergage Class Reference

| Inherits from | Declared in    |
| ------------- | -------------- |
| `NSObject`    | `EVGContext.h` |

## Overview

This class is primarily used to configure and start the Marketing Cloud Personalization iOS SDK.

Tracking user interactions should typically be done from a `UIViewController`, see [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen) and [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.md) for the APIs.

## Startup

Within `UIApplicationDelegate -willFinishLaunchingWithOptions:`, first enable logging in `DEBUG` builds. Set the `userId` as soon as the authenticated user ID is known. Finally, provide the app’s Personalization configuration and start Personalization using `startWithClientConfiguration:`, as shown in the following examples.

- Objective C

  ```c
  // In AppDelegate.m
  #import <Evergage/Evergage.h>

  - (BOOL)application:(UIApplication *)application willFinishLaunchingWithOptions:(NSDictionary *)launchOptions {

      Evergage *evergage = [Evergage sharedInstance];

  #ifdef DEBUG
      evergage.logLevel = EVGLogLevelWarn;
  #endif

      // Recommended to set the authenticated user's ID as soon as known:
      evergage.userId = @"theAuthenticatedUserId";

      // Start Personalization with your Personalization Configuration:
      [evergage startWithClientConfiguration:^(EVGClientConfigurationBuilder * _Nonnull builder) {
          builder.account = @"yourEvergageAccount";
          builder.dataset = @"yourEvergageDataset";
          builder.usePushNotifications = YES;
  #ifdef DEBUG
          builder.useDesignMode = YES;
  #endif
      }];

      // ... existing code from your app starts here

      return YES;
  }
  ```

- Swift

  ```swift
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

      // Start Personalization with your Personalization Configuration:
      evergage.start { (clientConfigurationBuilder) in
          clientConfigurationBuilder.account = "yourEvergageAccount"
          clientConfigurationBuilder.dataset = "yourEvergageDataset"
          clientConfigurationBuilder.usePushNotifications = true
          clientConfigurationBuilder.useDesignMode = true
      }

      // ... existing code from your app starts here

      return true
  }
  ```

## User Info

To add information about the user, see [`userId`](#userid) and [`setUserAttribute:forName:`](#setuserattributeforname). In the examples above, setting the `userId` provides Personalization with the user’s authenticated ID. This could also have been called later, if the user’s ID was not known at startup, and would then be sent with subsequent events. Likewise, if your users belong to an account, see [`accountId`](#accountid) and [`setAccountAttribute:forName:`](#setaccountattributeforname).

## Testing

To easily and codelessly manage test campaigns from the device, the app can add an Personalization URL scheme and define one of the iOS open-url delegate methods, see [`[Evergage(Swizzling) handleOpenURL:]`](Evergage-Swizzling.md#handleopenurl:). For more information on testing your campaigns, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md) guide.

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

Starts Personalization with the specified configuration. Recommended to call from `willFinishLaunchingWithOptions:`. For example code, see the [Startup](#startup) section in this article. Once started, subsequent calls will have no effect, unless reset has been called due to an environment change.

```c
- (void)startWithClientConfiguration:(nonnull EVGClientConfigurationBlock)configurationBlock
```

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

Typically unused, for tracking behavior outside of individual `UIViewControllers`.

```c
@property (nullable, readonly) EVGContext *globalContext
```

**Availability**

1.2.0

**Discussion**

`nil` if Personalization is disabled.

A typical `UIViewController`-based app should instead use the `EVGScreen` returned by [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen), which automatically cleans up resources and stops timing/tracking on `UIViewController` disappear.

However, some apps have decoupled architectures/frameworks where referencing individual `UIViewControllers` can be problematic/undesirable. In those scenarios, apps can choose to instead use this `globalContext`.

Using the `globalContext` means losing some cleanup/safety mechanisms the SDK automatically provides, and so you must manually do these operations, as applicable:

- Stop accumulating view time on an item.
  - After calling any of the View APIs:
    - [`[EVGContext viewItem:]`](EVGContext.md#viewitem:)
    - [`[EVGContext viewItem:actionName:]`](EVGContext.md#viewitem:actionname:)
    - [`[EVGContext viewItemDetail:]`](EVGContext.md#viewitemdetail:)
    - [`[EVGContext viewItemDetail:actionName:]`](EVGContext.md#viewitemdetail:actionname:)
    - [`[EVGContext viewCategory:]`](EVGContext.md#viewcategory:)
    - [`[EVGContext viewCategory:actionName:]`](EVGContext.md#viewcategory:actionname:)
    - [`[EVGContext viewTag:]`](EVGContext.md#viewtag:)
    - [`[EVGContext viewTag:actionName:]`](EVGContext.md#viewtag:actionname:)
  - You’ll need to indicate when the item is no longer being viewed by calling the method again, supplying `nil` for the item parameter, such as `viewItem:nil;`
- Remove the `EVGCampaignHandler` when its lifecycle should end.
  - By calling [`[EVGContext setCampaignHandler:forTarget:]`](EVGContext.md#setcampaignhandler:fortarget:) again, supplying `nil` for the handler parameter, such as `setCampaignHandler:nil forTarget:@"sameTargetOriginallySetWith"`
  - If the campaign handler concerns a particular screen/UI of the app, it should be removed when the screen/UI would be removed. Otherwise the handler might contain strong references, preventing objects from being deallocated/released, and possibly even trying to handle a campaign which could result in crashes or unexpected behavior from UI-related objects being used beyond their expected lifecycle.

**See Also**

- [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen)

**Declared In**

Evergage.h

## Developer Utilities

### logLevel

Configures the threshold `EVGLogLevel` of messages to log. Will only log messages at this level of severity or greater.

```c
@property EVGLogLevel logLevel
```

**Discussion**

Recommended to set only during development in DEBUG builds.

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
