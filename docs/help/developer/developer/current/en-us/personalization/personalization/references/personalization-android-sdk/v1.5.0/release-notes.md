---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 568e0fe3d0f690435ee50875311dcb945e02e8e726f1d8a100f3d91a6e12e370
title: Marketing Cloud Personalization Android SDK Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/release-notes.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0650c58553a40c6a3bf479a2fcfbceb1d03dc03058fded6411a5b0432452d8d7
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization Android SDK Release Notes

## 1.5.0

_Released April 2026_

- Fixed a potential Application Not Responding (ANR) error by moving persisted configuration and queued event loading to a background thread during SDK initialization. This update prevents synchronous disk I/O from blocking the main thread on devices with low internal storage.
- Added [`Evergage.OnSdkReadyListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#onsdkreadylistener) and a corresponding [`start(ClientConfiguration, OnSdkReadyListener)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#startclientconfiguration-onsdkreadylistener) method to handle SDK readiness. The callback runs on the main thread after persisted state loads and the anonymous ID is stable. Use this overload when your app requires a reliable [`anonymousId`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#getanonymousid) before making an outbound request. Standard tracking calls don't need to wait and continue to queue automatically.
- Added the [`isServerConfigLoaded()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#isserverconfigloaded) method to check whether server configuration is loaded and events are campaign-eligible.
- Added [`OnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#onserverconfigloadedlistener) alng with the [`addOnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#addonserverconfigloadedlistener) and [`removeOnServerConfigLoadedListener`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#removeonserverconfigloadedlistener) methods. The listener runs on the main thread when server configuration is loaded and events are campaign-eligible, and fires immediately if configuration is already loaded when the listener is registered.
- Updated the [Mobile Data Campaigns Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/mobile-data-campaigns.md#register-campaign-handlers-after-server-configuration-loads) with the recommended pattern for deferring campaign handler registration until server configuration has loaded.

## 1.4.2

_Released March 2026_

- Added the Google Play SDK Console verification file for improved developer authentication.
- Resolved compatibility issues to ensure seamless performance on Android 15.
- Resolved a thread safety issue with `SimpleDateFormat` initialization.
- Resolved UI coordinate handling to ensure accurate data capture in event tracking.

## 1.4.1

_Released August 2024_

- Resolved an issue with host app minification and obfuscation (for instance, ProGuard) that caused class renaming.

## 1.4.0

_Released August 2023_

- Added [`removeFromCart`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#removefromcart) and [`viewCart`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcart) to [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md)

## 1.3.1

_Released June 2023_

- OS updates:

  - [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage-activity.md) needs to declare `android:exported` in the manifest
  - Official Google/Android nullability annotations have transitioned from the older `com.android.support:support-annotations` to the latest `androidx.annotation:annotation`. You may find that those annotation libraries declare using a specific Kotlin version, which may collide with other Kotlin versions declared by other dependencies in your app. One way to resolve this is to choose a Kotlin version to consistently use everywhere:

    ```
    // In your app's build.gradle :
    dependencies {
        //...

        // To consistently use Kotlin version 1.8.0 across transitive dependencies:
        implementation(platform("org.jetbrains.kotlin:kotlin-bom:1.8.0"))

        //...
    ```

- Push notification updates:
  - Verify user has granted permission to [the new Android 33 runtime notification permission](https://developer.android.com/develop/ui/views/notifications/notification-permission) before accepting the Firebase Cloud Messaging token
  - Support automatically getting token in more recent [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging) versions, when the host app is using Firebase and has enabled [`usePushNotifications`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/clientconfiguration-builder.md#usepushnotifications)
- Documentation updates:
  - Additional details in [`setFirebaseToken`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setfirebasetoken) and [Push Notifications Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-notifications.md) credentials
  - User consent should be obtained before calling [`start`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#startclientconfiguration)
  - Additional details in [`globalContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#getglobalcontext)

## 1.3.0

_Released December 2018_

- New feature: mobile push notification campaigns, supporting [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- Automatically gather time zone, to support time zone specific scheduling of push notification campaigns
- Expanded app-defined [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/clientconfiguration.md) provided on [`start`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#startclientconfiguration)
- Fixed [test URL confirmation toasts](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md#test-urls-on-device) (Android window permissions had changed)
- Support accumulating time viewed via [`viewCategory`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategory) and [`viewTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtag), as was already done for [`viewItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem) and [`viewItemDetail`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemdetail)
- Support optional different action name in view APIs, via
  - [`viewItem(Item, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemitem-string)
  - [`viewItemDetail(Item, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemdetailitem-string)
  - [`viewCategory(Category, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategorycategory-string)
  - [`viewTag(Tag, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtagtag-string)

## 1.2.3

_Released June 2017_

- Fixed: After [`reset`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#reset), the SDK needs to once again automatically fetch the initial configuration from the server
- Documentation improvements

## 1.2.2

_Released December 2016_

- Released to [Maven Central](https://repo1.maven.org/maven2/com/evergage/android/evergage-android-sdk/)
- Updated the [Integration Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/integration.md)

## 1.2.1

_Released November 2016_

First GA public release

- Network: Queueing, connectivity monitoring
- Tracking: APIs, Screen/Activity context, lifecycle monitoring (Activities, "foreground", "background")
- Campaigns: Data, In-App Message, URL-handling for testing
- Auto-detects DEBUG/debuggable builds and adjusts default log level
