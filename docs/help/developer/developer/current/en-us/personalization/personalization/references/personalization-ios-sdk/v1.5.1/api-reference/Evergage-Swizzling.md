---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16511ad934d733aac00e460cdbfbcceb86911374cb4681c6d9d0c32452d31bd2
title: Evergage(Swizzling) Category Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/api-reference/Evergage-Swizzling.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage-Swizzling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff0dfa237cd3d3f029382fe06588071b36b1d467816ddd6e0a60c1cb1fde934
products:
  - Salesforce Personalization
---
# Evergage(Swizzling) Category Reference

| Declared in            |
| ---------------------- |
| `Evergage+Swizzling.h` |

## Overview

"Swizzling" is a technique that Marketing Cloud Personalization can use to automatically listen for info it needs to support Personalization features you’ve enabled. Swizzling eliminates the need for you to manually forward info to Personalization via API calls.

## What Personalization Swizzles

- Open URL for Testing
  - See [`handleOpenURL:`](#handleopenurl) for details. Legacy UIKit apps declare an app-delegate URL callback for Personalization to swizzle. UIKit scene apps must explicitly forward both cold-launch URL contexts and `scene:openURLContexts:`; SwiftUI apps forward URLs from `.onOpenURL`. Scene-delegate URL callbacks are not automatically swizzled.
  - This swizzling can be disabled, see [`swizzlingEnabled`](#swizzlingenabled).
- Push Notifications
  - APNS token
    - For more information, see [`setAPNSToken:`](#setapnstoken). Your app must still declare the delegate method to allow Personalization to "listen" as well.
  - Firebase token
    - For more information, see [`setFirebaseToken:`](#setfirebasetoken). Your app must still declare the delegate method to allow Personalization to "listen" as well.
  - Notification received
    - For more information, see [`handleNotification:actionIdentifier:`](#handlenotificationactionidentifier). Your app must still declare one of the iOS notification-received methods to allow Personalization to "listen" as well.
  - This swizzling can be disabled, see [`swizzlingEnabled`](#swizzlingenabled).
- `UIViewController`

  - `viewDidAppear:` and `viewWillDisappear:`. To manage the lifecycle of the associated [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen), stopping view time tracking and releasing resources as appropriate.
  - This swizzling currently cannot be disabled.

    **important:** iOS unfortunately does not enforce classes to call `[super viewDidAppear:]` and `[super viewWillDisappear:]`, despite documentation stating “you must call super at some point in your implementation”. Be sure your classes comply.

## Swizzle Safety

Personalization takes care to swizzle safely:

- Personalization will only extend found methods - If your app isn’t declaring some method to discover information, Personalization won’t add a listener for you. While this approach may require slightly more app code, it makes clear what Personalization can listen to, and avoids potential issues where adding a new method could change behavior (for example, adding a higher-priority callback resulting in some other callback not getting called at all).
- Swizzle exactly once, using `dispatch_once`
- For static classes, swizzle in a category’s `+load` method
- For dynamic delegate classes discovered at runtime:
  - If the delegate already exists, Personalization `dispatch_once` swizzles the delegate class
  - Otherwise, Personalization `dispatch_once` swizzles `setDelegate:`. When Personalization sees the first non-nil delegate, it `dispatch_once` swizzles the delegate class
  - Personalization only ever swizzles the first non-nil delegate. This measure We noticed some other 3rd party libraries replacing a delegate with a proxy to the original delegate, and swizzling both classes led to double-processing.

## Swizzle Code

Below you can see a simplified version of how Personalization swizzles a method. Personalization also takes precautions to try or catch `NSExceptions`, etc.

```c
@implementation SomeClass (Evergage)
+ (void)load {
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        __block IMP originalIMP = [EVGSwizzler replaceMethod:@selector(someMethod:) inClass:[self class] withBlock:^(id _self, id someParam) {
            // Call original implementation:
            ((void(*)(id,SEL,id))originalIMP)(_self, @selector(someMethod:), someParam);

            // ... Personalization processing ...
        }];
    });
}
@end

@implementation EVGSwizzler
+ (nullable IMP)replaceMethod:(nonnull SEL)selector inClass:(nonnull Class)cls withBlock:(nonnull id)block {
    // Finds method on this class or superclass
    Method originalMethod = class_getInstanceMethod(cls, selector);
    if (!originalMethod) {
        // No orignal method found, abort
        return nil;
    }

    IMP originalIMP = method_getImplementation(originalMethod);
    if (!originalIMP) {
        // No original implementation found, abort
        return nil;
    }

    // Replaces the implementation with the block, which calls the returned original implementation
    IMP newIMP = imp_implementationWithBlock(block);
    class_replaceMethod(cls, selector, newIMP, method_getTypeEncoding(originalMethod));
    return originalIMP;
}
@end
```

## Other Methods

### swizzlingEnabled

If swizzling is enabled for the Personalization iOS SDK.

```c
+ (BOOL)swizzlingEnabled
```

**Availability**

1.3.0

**Discussion**

Defaults to `YES` (enabled). To disable, add `EvergageSwizzlingEnabled` to the app’s `Info.plist` file with a boolean value of `NO`. See [`Evergage(Swizzling)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage-Swizzling.md) for more details, including additional code you must write to forward information to Personalization.

## URLs for Testing

In a legacy UIKit app with swizzling enabled, define a `UIApplicationDelegate` URL callback and register the Personalization URL scheme. In a scene-based app, explicitly call `handleOpenURL:` from both `scene:willConnectToSession:options:` and `scene:openURLContexts:`, regardless of the swizzling setting. SwiftUI apps call it from `.onOpenURL`.

### handleOpenURL:

```c
- (BOOL)handleOpenURL:(nonnull NSURL *)url
```

**Parameters**

| Parameters | Description                                                                                                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `url`      | The URL delivered by the app's URL callback: a `UIApplicationDelegate` callback in a legacy app, a URL context in `scene:willConnectToSession:options:` or `scene:openURLContexts:` in UIKit scene apps, or `.onOpenURL` in SwiftUI. |

**Return Value**

`YES`, if the URL was Personalization specific

**Availability**

1.2.0 (moved from `Evergage.h`)

**Discussion**

By default, Personalization will swizzle any of these open-URL methods you define:

- `application:openURL:options:`
- `application:openURL:sourceApplication:annotation:`
- `application:handleOpenURL:`

However, if you disable swizzling in the `Info.plist` (see [`swizzlingEnabled`](#swizzlingenabled)), then you will need to manually call this method from your open-URL method.

In a scene-based UIKit app, call this method for each URL in `connectionOptions.URLContexts` in `scene:willConnectToSession:options:` and for each URL in `scene:openURLContexts:`. In SwiftUI, use `.onOpenURL`. Explicit scene forwarding is required with swizzling enabled or disabled. For examples, see [Forward Test URLs in a Scene-Based App](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md#forward-test-urls-in-a-scene-based-app).

SDK 1.5.1 supports scene-based forwarding with swizzling enabled and includes scene-compatible testing alerts. Swift callers use `handleOpen(_:)`. Objective-C callers use `handleOpenURL:`. The method itself has been available since SDK 1.2.0. The scene behavior requires SDK 1.5.1.

This method enables Personalization to handle Personalization-related URLs. Used so test campaigns can easily and codelessly be managed by opening URLs in Safari on the device.

Your app must also add support for this Personalization URL scheme. For more information, see the [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md).

For the URL formats below:

- `<URLScheme>` is the Personalization-generated URL scheme for the app, which is located in the Personalization UI. To retrieve the URL scheme, select **Dataset**, then **Settings** > **Sources** > **Apps** > (this app) > **URL Scheme:** (format “evgxxxxx”).
- `<ExpID>` is the ID of a specific campaign experience, which can be found in the Personalization UI. To retrieve the `ExpID`, select the **Dataset**, then **Campaigns** > **Campaign Summary** of the campaign the experience is in.
- These URLs do not aggregate or combine. The most recent one determines the behavior.
- Testing lasts for 30 minutes, or until the app is terminated or another test URL is entered.

There are three test URL formats:

- Test All Campaigns:

  ```
  <URLScheme>://test/all
  ```

  In addition to default behavior of showing mobile campaigns in the `Published` state, also show mobile campaigns that are in the `Test` state. All campaign rules will still be active.

- Test a Specific Experience:

  ```
  <URLScheme>://test/<ExpId>
  ```

  In addition to the default behavior of showing mobile campaigns in the `Published` state, also show the particular experience of a mobile campaign, regardless of the campaign’s state and the rules that normally determine when the experience appears.

- Stop Testing:

  ```
  <URLScheme>://test/none
  ```

  Return to the default behavior of showing mobile campaigns in the `Published` state only.

**See Also**

- [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md)

## Push Notifications

### setAPNSToken:

Typically, you don't need to directly invoke this method. If your app uses Apple Push Notification Service (APNS), simply ensure the following:

- Confirm that your app's `UIApplicationDelegate` defines the method `application:didRegisterForRemoteNotificationsWithDeviceToken:`.
- Your app calls `registerForRemoteNotifications` on `UIApplication` regularly on/after launch, as applicable (such as after the user has completed the notification onboarding process and opted in). Doing so ensures periodic calls to the mentioned delegate method, thereby providing the ability to react off of permission changes, etc.
- For iOS versions 10 and above, use the `UNUserNotificationCenter` to request user permission for displaying notifications.

```c
- (void)setAPNSToken:(nonnull NSData *)token
```

**Parameters**

| Parameters | Description                          |
| ---------- | ------------------------------------ |
| `token`    | The APNS token as received from iOS. |

**Availability**

1.3.0

**Discussion**

By default, Personalization will swizzle the method `application:didRegisterForRemoteNotificationsWithDeviceToken:`, if defined. However, if you disable swizzling in the `Info.plist`, you will need to call this method directly to provide the APNS token.

This method notifies Personalization when the app’s APNS token changes, in order to support Personalization push notification campaigns.

This method will have no effect if you don't enable support for push notifications. For more information, see [`[EVGClientConfigurationBuilder usePushNotifications]`](EVGClientConfigurationBuilder.md#usepushnotifications).

Personalization will only send push notifications to the most recent user. For more information, see [`[Evergage userId]`](Evergage.md#userid).

Personalization automatically tracks clicks and opens for typical push notifications. However, when you need to call a method to track a click, use [`[EVGContext trackClickthrough:actionIdentifier:]`](EVGContext.md#trackclickthrough:actionidentifier:).

The `setAPNSToken:` method can automatically determine if the token is for APNS production vs APNS sandbox.

For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).

**See Also**

- [`[EVGClientConfigurationBuilder usePushNotifications]`](EVGClientConfigurationBuilder.md#usepushnotifications)
- [`[Evergage userId]`](Evergage.md#userid)
- [`[EVGContext trackClickthrough:actionIdentifier:]`](EVGContext.md#trackclickthroughactionidentifier)
- [`setFirebaseToken:`](#setfirebasetoken)

### setFirebaseToken:

The `setFirebaseToken:` method notifies Personalization when your app's Firebase Messaging token changes, to support Personalization push notification campaigns using Firebase Cloud Messaging.

You do not normally need to call this method. If your app uses Firebase Messaging, simply ensure your `FIRMessagingDelegate` defines the method `messaging:didReceiveRegistrationToken:`.

**note:** Personalization also supports APNS with or without Firebase, and requires an APNS token even when using Firebase. For more information, see [`setAPNSToken:`](#setapnstoken).

```c
- (void)setFirebaseToken:(nonnull NSString *)token
```

**Parameters**

| Parameters | Description         |
| ---------- | ------------------- |
| `token`    | The Firebase token. |

**Availability**

1.3.0

**Discussion**

By default, Personalization will swizzle your `FIRMessagingDelegate`'s `messaging:didReceiveRegistrationToken:` method, if defined. However, if you disable swizzling in the `Info.plist`, you will need to manually call this method.

This method will have no effect if you don't enable support for push notifications. For more information, see [`[EVGClientConfigurationBuilder usePushNotifications]`](EVGClientConfigurationBuilder.md#usepushnotifications).

Personalization will only send push notifications to the most recent user. For more information, see [`[Evergage userId]`](Evergage.md#userid).

Personalization automatically tracks clicks and opens for typical push notifications. However, when you need to call a method to track a click, use [`[EVGContext trackClickthrough:actionIdentifier:]`](EVGContext.md#trackclickthrough:actionidentifier:).

For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md).

**See Also**

- [`[EVGClientConfigurationBuilder usePushNotifications]`](EVGClientConfigurationBuilder.md#usepushnotifications)
- [`[Evergage userId]`](Evergage.md#userid)
- [`[EVGContext trackClickthrough:actionIdentifier:]`](EVGContext.md#trackclickthroughactionidentifier)
- [`setAPNSToken:`](#setapnstoken)

### handleNotification:actionIdentifier:

You do not normally need to call this method. If your app uses push notifications, simply ensure you receive them by defining a notification-received method.

```c
- (void)handleNotification:(nullable NSDictionary *)notification actionIdentifier:(nullable NSString *)actionIdentifier
```

| Parameters         | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `notification`     | The notification or `userInfo` as received from iOS.  |
| `actionIdentifier` | The `actionIdentifier` from the notification, if any. |

**Availability**

1.3.0

**Discussion**

By default, Personalization will swizzle any of these notification-received methods you define:

- `UNUserNotificationCenterDelegate userNotificationCenter:didReceiveNotificationResponse:withCompletionHandler:`
- `UIApplicationDelegate application:didReceiveRemoteNotification:`
- `UIApplicationDelegate application:didReceiveRemoteNotification:fetchCompletionHandler:`
- `UIApplicationDelegate application:handleActionWithIdentifier:forRemoteNotification:completionHandler:`
- `UIApplicationDelegate application:handleActionWithIdentifier:forRemoteNotification:withResponseInfo:completionHandler:`

However, if you disable swizzling in the `Info.plist` (see [`swizzlingEnabled`](#swizzlingenabled)), then you will need to manually call this method from your notification-received method.

This method notifies Personalization when the app receives/processes a notification, so Personalization can update campaign attribution statistics.
