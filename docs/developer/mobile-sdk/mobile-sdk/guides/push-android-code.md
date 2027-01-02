---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09e784ad2728b3c10230ab4b371fac5629f1d9bca295c6d964c14b424f8cff6c
title: Code Modifications (Android)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-android-code.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-android-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea7268a567c788f9d3efd6cb0c93659b1c4afdef1bff2b92abfb45521cdb07cc
products:
  - Mobile App
---
# Code Modifications (Android)

To configure your Mobile SDK app to support push notifications:

1.  [Add a Firebase Configuration File](https://firebase.google.com/docs/android/setup#add-config-file) as described in the Google Firebase docs.

2.  Create a class in your app that implements `PushNotificationInterface`. `PushNotificationInterface` is a Mobile SDK Android interface for handling push notifications. `PushNotificationInterface` has a single method, `onPushMessageReceived(Bundle message)`:

    ```nolang
    public interface PushNotificationInterface {
        public void onPushMessageReceived(Bundle message);
    }
    ```

    In this method, you implement your custom functionality for displaying, or otherwise disposing of, push notifications.

3.  In the `onCreate()` method of your `Application` subclass, call the `SalesforceSDKManager.setPushNotificationReceiver()` method, passing in your implementation of `PushNotificationInterface`. Call this method immediately after the `SalesforceSDKManager.initNative()` call. For example:

    ```nolang
    @Override
    public void onCreate() {
       super.onCreate();
       SalesforceSDKManager.initNative(getApplicationContext(),
          new KeyImpl(), MainActivity.class);
       SalesforceSDKManager.getInstance().
          setPushNotificationReceiver(myPushNotificationInterface);
    }

    ```

## Configuring Push Notification Re-registration

Available in Mobile SDK 12.1 and later. Mobile SDK automatically re-registers devices for push notifications to maintain reliable delivery. By default, re-registration occurs when the app returns to the foreground. You can change this behavior by setting `PushService.pushNotificationsRegistrationType` before or after login.

| Value | Behavior |
|---|---|
| `ReRegistrationOnAppForeground` (default) | Re-registers when the app returns to the foreground. Uses Android WorkManager. |
| `ReRegisterPeriodically` | Re-registers all users every six days via a periodic Android WorkManager task. Use this to maintain push registration for users who open the app infrequently. |
| `ReRegistrationDisabled` | Disables automatic re-registration. |

```kotlin
// Re-register on foreground (default)
PushService.pushNotificationsRegistrationType =
    PushService.PushNotificationReRegistrationType.ReRegistrationOnAppForeground

// Re-register every 6 days via WorkManager
PushService.pushNotificationsRegistrationType =
    PushService.PushNotificationReRegistrationType.ReRegisterPeriodically

// Disable automatic re-registration
PushService.pushNotificationsRegistrationType =
    PushService.PushNotificationReRegistrationType.ReRegistrationDisabled
```

Available in Mobile SDK 14.0 and later. When `ReRegistrationOnAppForeground` is active, you can also control which users are re-registered by setting `PushService.foregroundRegistrationMode`.

| Value | Behavior |
|---|---|
| `ALL_USERS` (default) | Re-registers all authenticated users when the app foregrounds. |
| `CURRENT_USER` | Re-registers only the currently active user. Use this if your app is billed per login event (for example, some Publisher customers) to avoid triggering token refreshes for background users. |

```kotlin
// Re-register only the current user on foreground
PushService.foregroundRegistrationMode =
    PushService.PushNotificationForegroundRegistrationMode.CURRENT_USER
```

In Android apps, decryption of Notification Builder push notifications occurs automatically. Apex push notifications are not encrypted.
