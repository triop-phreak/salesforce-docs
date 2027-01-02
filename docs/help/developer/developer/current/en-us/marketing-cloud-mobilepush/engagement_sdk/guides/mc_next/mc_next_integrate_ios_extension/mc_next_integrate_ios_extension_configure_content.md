---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa6aab4f795eeede17a42836fc4113d78c98ba6b0567941991b71f76b3e41961
title: Configure the Content Extension for the iOS Extension SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension_configure_content.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f47f1ae2c3539c33b1d449a610cbe1c62132940ece194cc6e6cb5d721eabf4f0
products:
  - Marketing Cloud Engagement
---
# Configure the Content Extension for the iOS Extension SDK

To show rich media notifications in your app, add and configure a content extension in your project.

**note:** The configuration steps vary depending on your programming language. If you use Swift, click **View Swift code example** to expand the Swift example. If you use Objective-C, click **View Objective-C code example** to expand the Objective-C example.

## Add a Content Extension Target

Notification Content Extensions run as separate processes within your app, providing isolation and enhancing security.

1. In Xcode, go to **File** > **New** > **Target**.
2. From the **iOS** > **Application Extension** section, select **Notification Content Extension**.
3. Click **Next**.
4. Provide a name and configure your extension settings.
5. Click **Finish**.
6. In the general settings for your target, verify that the **Frameworks, Libraries, and Embedded Content** section lists the new extension. If it isn't present, add it.

## Integrate the Extension SDK with Your Content Extension

Integrate the `MCExtensionSDK` into your Content Extension by using the same process as the Service Extension. For detailed instructions, see [Integrate the Extension SDK with the Service Extension](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_extension_configure_service.md#integrate-the-extension-sdk-with-the-service-extension).

After you complete the integration, verify that your Content Extension’s target settings list the library in the **Frameworks, Libraries, and Embedded Content** section.

![The Frameworks, Libraries, and Embedded Content section for a project, showing the new extension highlighted.](https://developer.salesforce.com/media/quickstart/configure-ext-ios-sdk-8.png)

## Inherit from SFMCNotificationViewController

Remove the provided sample code and inherit the main class of the Content Extension from `SFMCNotificationViewController`.

<details>
<summary>View Swift code example</summary>

```swift
import UIKit
import UserNotifications
import UserNotificationsUI
import MCExtensionSDK

class NotificationViewController: SFMCNotificationViewController { }
```

</details>

<details>
<summary>View Objective-C code example</summary>

**Header file**

```objc
#import <UIKit/UIKit.h>
#import <MCExtensionSDK/MCExtensionSDK.h>

@interface NotificationViewController : SFMCNotificationViewController

@end
```

**Implementation file**

```objc
#import "NotificationViewController.h"

@implementation NotificationViewController

@end
```

</details>

**note:** `SFMCNotificationViewController` fully manages UI rendering. Don’t implement or override any `UIViewController` methods in the principal class of the content extension.

## Project and Info.plist Configuration

Configure your project and content extension’s `Info.plist` file to register the notification category, build the UI programmatically, and turn on user interaction.

### Set Up the Extension Category

Set up the notification category in your content extension’s `Info.plist` file to match the category in Marketing Cloud Next.

1. Work with your Marketing Admin to obtain the category name for your Rich UI template.
2. In your content extension’s `Info.plist` file, set the value for `UNNotificationExtensionCategory` under `NSExtension > NSExtensionAttributes`.

### Build the UI Programmatically

The `MCExtensionSDK` builds the notification UI programmatically. Configure your project to build the UI in code.

1. Remove the storyboard reference by deleting the `NSExtensionMainStoryboard` item from `Info.plist > NSExtension`.
2. Add the `NSExtensionPrincipalClass` key to `Info.plist > NSExtension`

   - Value type: `String`
   - Value: `$(PRODUCT_MODULE_NAME).<MainClassName>`

   **note:** For Objective-C projects, specify the class name directly.

3. Remove `MainInterface.storyboard` from your project.

### Turn On User Interaction

Add this key to your content extension’s `Info.plist` file.

- Key: `UNNotificationExtensionUserInteractionEnabled`
- Value type: Boolean
- Value: `YES`

This screenshot illustrates an `Info.plist` file in a Swift-based implementation with configured `NSExtensionAttributes` and `NSExtensionPrincipalClass`.

![The details of the Info.plist file for a Swift-based implementation with configured NSExtensionAttributes and NSExtensionPrincipalClass](https://developer.salesforce.com/media/quickstart/configure-ext-ios-sdk-9.png)

This screenshot illustrates an `Info.plist` file in an Objective-C-based implementation with configured `NSExtensionAttributes` and `NSExtensionPrincipalClass`.

![The details of the Info.plist file for an Objective-C-based implementation with configured NSExtensionAttributes and NSExtensionPrincipalClass](https://developer.salesforce.com/media/quickstart/configure-ext-ios-sdk-10.png)

## Other Configuration Steps

Implement the `sfmcProvideConfig()` method to define custom log levels and HTTP timeout settings.

<details>
<summary>View Swift code example</summary>

```swift
import UIKit
import UserNotifications
import UserNotificationsUI
import MCExtensionSDK

class NotificationViewController: SFMCNotificationViewController {

  override func sfmcProvideConfig() -> SFContentExtensionConfig {
    var logLevel: LogLevel = .none
  #if DEBUG
    logLevel = .debug
  #endif

    return SFContentExtensionConfig(logLevel: logLevel, timeoutIntervalForRequest: 30.0)
  }
}
```

</details>

<details>
<summary>View Objective-C code example</summary>

```objc
#import "NotificationViewController.h"

@implementation NotificationViewController

- (SFMCContentExtensionConfig *)sfmcProvideConfig {
    SFMCExtensionSdkLogLevel logLevel = SFMCExtensionSdkLogLevelNone;
#if DEBUG
    logLevel = SFMCExtensionSdkLogLevelDebug;
#endif
    return [[SFMCContentExtensionConfig alloc] initWithLogLevel:logLevel timeoutIntervalForRequest:30.0];
}
```

</details>

**note:** iOS blocks insecure (non-HTTPS) URLs by default. To load carousel images from HTTP URLs, configure an [exception](https://developer.apple.com/documentation/security/preventing-insecure-network-connections#Configure-Exceptions-Only-When-Needed-Prefer-Server-Fixes).
