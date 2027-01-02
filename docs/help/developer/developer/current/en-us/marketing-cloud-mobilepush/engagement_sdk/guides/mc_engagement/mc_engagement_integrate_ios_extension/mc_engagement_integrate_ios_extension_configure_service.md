---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad03418e0515e6152492b3038678ab43999938b89a25681cbb492d7cb4dd5f1f
title: Configure the Service Extension for the iOS Extension SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension_configure_service.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_extension_configure_service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 217e5de05e3b824633493f1b85c8835f62a62f4170392ef32ba2f37e0e06c6ad
products:
  - Marketing Cloud Engagement
---
# Configure the Service Extension for the iOS Extension SDK

Setup and configure the Notification Service Extension for use with the iOS Extension SDK.

## Add a Service Extension Target

The notification service app extension is a bundle within your main app. To add a service extension target, complete these steps.

1. In Xcode, go to **File** > **New** > **Target**.
2. In the iOS > Application Extension section, select **Notification Service Extension**.
3. Click **Next**.
4. Configure the app extension and click **Finish**.
5. In the General Settings section for your project target, verify that the new extension is listed under **Frameworks, Libraries, and Embedded Content**. If it isn’t listed there, add it.

   **important:** Use the same Xcode-managed profile for the extension targets as the main project. Match the service extension version to the main app version whenever possible, and prefix the service extension bundle ID with the main app’s bundle ID. For example, if the main app’s bundle ID is `com.salesforce.MyAwesomeApp`, the service extension bundle ID can be `com.salesforce.MyAwesomeApp.MyServiceExtension`.

## Integrate the Extension SDK with the Service Extension

To integrate the Service Extension, add the dependencies to CocoaPods or Swift Package Manager (SPM). You can also add the dependencies manually.

- [Integrate the SDK with CocoaPods](#integrate-the-extension-sdk-with-cocoapods)
- [Integrate the SDK with Swift Package Manager (SPM)](#integrate-the-extension-sdk-with-swift-package-manager)
- [Integrate the SDK Manually](#integrate-the-extension-sdk-manually)

### Integrate the Extension SDK with CocoaPods

If you use CocoaPods to manage dependencies for your app, add the extension SDK to your Podfile.

1. Update your Podfile to include the extension SDK.

```swift
target '<appTarget>' do
  use_frameworks!
  pod 'MarketingCloudSDK'
end

target '<appExtensionTarget>' do
  use_frameworks!
  pod 'MarketingCloud-ExtensionSDK'
end
```

2. In your project directory, run `pod install`.
3. Open the `.xcworkspace` file that CocoaPods generates.

**important:** Don't open the `.xcodeproj` file directly. Opening a project file instead of a workspace can lead to errors.

For more information about updating Podfiles, see _Using CocoaPods_: [Adding pods to an Xcode project](https://guides.cocoapods.org/using/using-cocoapods.html) on the CocoaPods documentation site.

### Integrate the Extension SDK with Swift Package Manager

If you use Swift Package Manager (SPM) to manage dependencies for your app, add the extension SDK to your Podfile.

1. On the **Package Dependencies** tab of your project’s settings, click the plus sign (**+**) to add a package.
2. Search for the package `MCExtensionSDK` using the URL `https://github.com/salesforce-marketingcloud/extension-sdk-ios.git`
3. Select the package to include it in your app.

### Integrate the Extension SDK Manually

If you don't use CocoaPods or Swift Package Manager, you can add the extension packages manually.

1. Download the [MCExtensionSDK](https://github.com/salesforce-marketingcloud/extension-sdk-ios/releases/tag/v1.0.0).
2. Copy the `MCExtensionSDK` directory from your downloads folder to your project directory.

   **note:** To keep the binary in a different location, adjust the Framework Search Path (`FRAMEWORK_SEARCH_PATHS`) in your build settings.

3. In your project, select the Service Extension target
4. In the General Settings for your project, in the **Frameworks, Libraries, and Embedded Content** section, add the `MCExtensionSDK` framework.

## Inherit from SFMCNotificationService

After you add the dependencies to your project, inherit the main class of the Service Extension from the `SFMCNotificationService` class.

If your project is written in Swift, use this code to inherit the service.

```swift
import UserNotifications
import MCExtensionSDK

class NotificationService: SFMCNotificationService { }
```

If your project uses ObjectiveC, use this header.

```objc
#import <UserNotifications/UserNotifications.h>
#import <MCExtensionSDK/MCExtensionSDK.h>

@interface NotificationService : SFMCNotificationService

@end
```

In your ObjectiveC implementation file, use this code.

```objc
#import "NotificationService.h"

@implementation NotificationService

@end
```

**warning:** Don’t implement any `UNNotificationServiceExtension` methods, such as `func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) → Void)` or `open func serviceExtensionTimeWillExpire()`.

## Additional Configuration Options

The `MCExtensionSDK` manages the `UNNotificationServiceExtension` lifecycle methods. You can customize some of the ways the extension behaves.

- Enabling or disabling logging and configuring log levels
- Downloading and attaching images or videos to push notifications
- Adding custom key-value pairs to the notification’s `userInfo`
- Performing other necessary operations

### Configure Logging

To enable or disable logging and configure log levels, use this code to override the `sfmcProvideConfig()` method:

```swift
override func sfmcProvideConfig() → SFNotificationServiceConfig
```

### Configure Thumbnail

To enable or disable the first image of the Carousel template as a thumbnail, use this code to override the `sfmcProvideConfig()` method.

```
override func sfmcProvideConfig() -> SFNotificationServiceConfig {
    return SFNotificationServiceConfig(logLevel: .debug, shouldShowCarouselThumbnail: false)
}
```

Next, set the value of the `shouldShowCarouselThumbnail` property. This property is `true` by default.

This property is available in version 9.0.1 and later.

```
- (SFMCNotificationServiceConfig *)sfmcProvideConfig {
 return [[SFMCNotificationServiceConfig alloc] initWithLogLevel:SFMCExtensionSdkLogLevelDebug shouldShowCarouselThumbnail:NO];
}
```

### Execute Custom Code

To execute custom code, override `func sfmcDidReceive(_ request: UNNotificationRequest, mutableContent: UNMutableNotificationContent, withContentHandler contentHandler: @escaping ([AnyHashable : Any]?) → Void)` to process notifications, such as downloading media or adding custom key-value pairs.

This code example depicts a Swift-based implementation where `SFMCNotificationService` is extended to configure logging through `sfmcProvideConfig()` and customize push notification handling in `sfmcDidReceive(_:mutableContent:withContentHandler:)`, allowing for operations like adding custom key-value pairs.

<details>

<summary>View this code example</summary>

```swift
import UserNotifications
import MCExtensionSDK

class NotificationService: SFMCNotificationService {

    // Use this method to enable logging and change logging levels.
    override func sfmcProvideConfig() -> SFNotificationServiceConfig {
        var logLevel: LogLevel = .none
#if DEBUG
        logLevel = .debug
#endif
        return SFNotificationServiceConfig(logLevel: logLevel)
    }

    // Use this method only when you need to do custom processing.
    // Don’t modify mutableContent.request.content.userInfo directly.
    // To add a custom key in notification userInfo, then return a dictionary in the completion handler.

    // Like the `UNNotificationServiceExtension` method - func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) → Void),
    // the system limits the amount of time that can be allocated to performing the processing operation.
    override func sfmcDidReceive(_ request: UNNotificationRequest, mutableContent: UNMutableNotificationContent, withContentHandler contentHandler: @escaping ([AnyHashable : Any]?) -> Void) {
        // Your custom code here

        // Add custom key-value pairs here
        var customUserInfo: [AnyHashable : Any] = [:]
        customUserInfo["MyCustomKey"] = "MyCustomValue"

        // Call the content handler to signal the end of your processing operation.
        contentHandler(customUserInfo)
    }
}
```

</details>

This example shows an Objective-C-based implementation where `SFMCNotificationService` is extended to configure logging and handle custom push notification processing.

<details>

<summary>View this code example</summary>

```objc
#import "NotificationService.h"

@implementation NotificationService

// Use this method to enable logging and change logging levels
- (SFMCNotificationServiceConfig *)sfmcProvideConfig {
    SFMCExtensionSdkLogLevel logLevel = SFMCExtensionSdkLogLevelNone;
#if DEBUG
    logLevel = SFMCExtensionSdkLogLevelDebug;
#endif
    return [[SFMCNotificationServiceConfig alloc] initWithLogLevel: logLevel];
}

// Use this method only when you need to do custom processing.
// Don’t modify mutableContent.request.content.userInfo directly.
// To add a custom key in notification userInfo, then return a dictionary in the completion handler.

  // Like the `UNNotificationServiceExtension` method - func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) → Void),
  // the system limits the amount of time that can be allocated to performing the processing operation.
- (void)sfmcDidReceiveRequest:(UNNotificationRequest *)request
               mutableContent:(UNMutableNotificationContent *)mutableContent
           withContentHandler:(void (^)(NSDictionary * __nullable))contentHandler {
    // Your custom code here
    //...

    // Add custom key-value pairs here
    NSDictionary *customUserInfo = @{@"MyCustomKey": @"MyCustomValue"};

    // Call the content handler to signal the end of your processing operation.
    contentHandler(customUserInfo);
}
@end
```

</details>
