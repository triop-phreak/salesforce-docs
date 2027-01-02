---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6431e4098c49f1ced6665856fe990ce0507fae41490d1888415cbbd97edd865a
title: Install the Service Chat SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/ios-sdk-install-overview.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-sdk-install-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a3a1048d4502060a266ffce010780ba24532ae693498ef38fa553885024613f
products:
  - Service Cloud
---

# Install the Service Chat SDK for iOS

Before you can use the iOS SDK, install the SDK and configure your project.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

1.  Add the SDK frameworks to your project.

    You can add the frameworks using [Swift Package Manager](https://developer.apple.com/documentation/swift_packages), using [CocoaPods](https://cocoapods.org/), or by downloading and adding the frameworks manually.

    To add the frameworks using Swift Package Manager, add a package dependency to your app using the following public URL: `https://github.com/Salesforce-Async-Messaging/Swift-Package-ServiceChat`.

    To learn more about package dependencies, see [Adding Package Dependencies to Your App](https://developer.apple.com/documentation/swift_packages/adding_package_dependencies_to_your_app) in Apple's Developer Documentation.

    **important:** The Swift Package Manager installation method is only supported for the Service Chat feature. To install the SDK for Knowledge or Case Management, use one of the other installation methods.

    Alternatively, you can [add the frameworks files manually](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-install-sdk-manually.md) or [install the frameworks using CocoaPods](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-install-sdk-cocoapods.md).

2.  Add descriptions for why the app needs access to the device's camera and photo library.

    Add string values for "Privacy - Camera Usage Description" and "Privacy - Photo Library Usage Description" in your `Info.plist` file. To learn more about these properties, see [Cocoa Keys](https://developer.apple.com/library/prerelease/content/documentation/General/Reference/InfoPlistKeyReference/Articles/CocoaKeys.html) in Apple's reference documentation.

    Sample values for these keys:

    ```xml
    <key>NSCameraUsageDescription</key>
    <string>Used when sending an image to an agent.</string>
    <key>NSPhotoLibraryUsageDescription</key>
    <string>Used when sending an image to an agent.</string>
    ```

You're now ready to get started using the SDK!
