---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72de49067091aca548dfcb62cb22d4c97491776cb12f69b45da45f5cfc109842
title: Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/integration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd86e7b12c07ddd514ccf2ec5d61ce4674b96c64a565114b74b57881f11fafdb
products:
  - Salesforce Personalization
---
# Integration

## Supported iOS Versions

The Marketing Cloud Personalization iOS SDK supports the following:

- iOS 15.0 or later (starting with SDK 1.5.1)
- Swift and Objective-C, with Module support
- Integration via Swift Package Manager (recommended), or direct/manual integration using static and dynamic XCFrameworks
- CocoaPods (legacy): SDK 1.5.1 is the last release published to CocoaPods

### Minimum Version Change in SDK 1.5.1

SDK 1.5.1 raises the minimum supported iOS version from 12.0 to 15.0. For platform compatibility information, see [Apple’s SDK and system requirements](https://developer.apple.com/xcode/system-requirements/).

To adopt SDK 1.5.1, set your app’s deployment target to iOS 15.0 or later and update the SDK dependency. SDK 1.5.1 no longer supports deploying your app to iOS 12, 13, or 14. Apps that must continue supporting those versions cannot adopt SDK 1.5.1. The scene-preview fixes are not available in SDK 1.5.0.

## Add Your App to Your Dataset

To add your app to your dataset in the Personalization UI, do the following.

1. Log in to the Personalization UI and select the desired dataset.

   **note:** For an initial integration, we recommend using a non-production dataset.

2. From the left-hand menu, select **Mobile** > **Native App Setup**.

   **note:** If this feature is disabled for your dataset, contact the Personalization support team to enable it.

3. In the **Platform** drop-down menu, select **iOS**.
4. Enter an **App Name**.
5. Enter the exact **Bundle ID** for your app from Xcode. To retrieve the Bundle ID from Xcode, select the app **Target**, the **General** tab, and look under the first **Identity** section for **Bundle Identifier**.
6. Click **Create New App**.

   **important:** You can add up to 8 native apps to a single dataset. However, deleting an app doesn't free up space for a new one.

Personalization supports two modes of integration:

- Integration with Swift Package Manager (recommended)
- Direct or manual integration
- Integration with CocoaPods (legacy)

## Integration with Swift Package Manager

The Personalization iOS SDK is available through Swift Package Manager as a static XCFramework, starting with SDK 1.5.1. Add the package from this [public repository](https://github.com/salesforce-marketingcloud/marketingcloud-personalization-ios-sdk).

To add the package in Xcode, do the following.

1. In Xcode, choose **File** > **Add Package Dependencies**.
2. Enter the package repository URL shown above.
3. Select a version rule, such as **Up to Next Major Version** starting at 1.5.1.
4. Add the Evergage library to your app target.

To add the package in a Package.swift file instead, use the following.

```
dependencies: [
    .package(url: "https://github.com/salesforce-marketingcloud/marketingcloud-personalization-ios-sdk", from: "1.5.1")
],
targets: [
    .target(name: "YourApp", dependencies: [
        .product(name: "Evergage", package: "marketingcloud-personalization-ios-sdk")
    ])
]
```

**note:** The Swift Package Manager integration uses the static XCFramework. If you need the dynamic XCFramework (for example, for app extensions that share the framework), use the [direct or manual integration](#direct-or-manual-integration).

Next, proceed to [initialize and start the Personalization SDK](#initialize-and-start-the-personalization-sdk).

## Direct or Manual Integration

The Personalization iOS SDK is available as a static and dynamic XCFramework.

For a manual integration, do the following.

1. Extract the [SDK zip file](https://s3.amazonaws.com/evergage-dist/mobile-sdk/ios/evergage-sdk-ios-1.5.1.zip).
2. Open either the `static` or `dynamic` folder and locate the `Evergage.xcframework` folder within.

   **note:** We recommend using the `static` integration.

3. Drag the chosen `Evergage.xcframework` folder from a Finder window onto the left **Project Navigator** pane in your Xcode project.

   - If you already have a folder/location where all your other Frameworks are, drag it there alongside the others.
   - In the resulting **Add files** popup window:
     - Ensure **Copy items if needed** is checked. Some apps will be unable to build/archive without this step, reporting a `not found` error.
     - Ensure your app targets are checked.
     - Click **Finish**.

   **note:** If you're using the dynamic `Evergage.xcframework`, ensure that it gets embedded alongside the app. For more information, see [Troubleshooting Manual Integrations](#troubleshooting-manual-integrations).

4. Clean build products and rebuild your app.

### Troubleshooting Manual Integrations

If you encounter build or runtime linking problems during manual integration, do the following to troubleshoot.

- In the Project navigator, click the root project or workspace
- For each applicable app target:
  - Click the app target under **Targets**
  - Click the **General** tab
  - Scroll down to **Frameworks, Libraries, and Embedded Content**
  - Verify whether `Evergage.xcframework` appears as an entry, and for its **Embed** column:
    - If using the static framework, verify whether the **Embed** value has its initial/unchanged **Do Not Embed** setting
    - If using the dynamic framework, ensure that the **Embed** value has either **Embed Without Signing** or **Embed & Sign**
  - Click the **Build Settings** tab
  - Check that the **Framework Search Paths** setting contains a path to where `Evergage.xcframework` was copied/installed into your project. If this setting is missing or inaccurate you may see `not found` errors upon building/archiving/running the app.
  - Check the **Link Frameworks Automatically** setting is **YES**. If you desire otherwise, under the **General** tab and **Linked Frameworks and Libraries** section, ensure the following have been added:
    - `UIKit.framework`
    - `SystemConfiguration.framework`
    - `CoreGraphics.framework`
    - `QuartzCore.framework`
    - `libz.tbd`
    - `UserNotifications.framework` (can be Optional/weak-linked)

Next, proceed to [initialize and start the Personalization SDK](#initialize-and-start-the-personalization-sdk).

## Integration with CocoaPods

**note:** CocoaPods trunk will be read-only in December, so SDK 1.5.1 is the last release published to CocoaPods. Existing versions continue to resolve. For new integrations and for later SDK releases, use Swift Package Manager or the direct or manual integration.

The Personalization iOS SDK is available as a vendored XCFramework via CocoaPods version 1.10 and higher. The podspec is configured to use the static XCFramework. However, you can use the dynamic XCFramework with a slight podspec edit. To integrate via CocoaPods, add a dependency on the [Evergage pod](https://cocoapods.org/pods/Evergage), as shown in the following example.

```
pod 'Evergage', '1.5.1'
```

Next, proceed to [initialize and start the Personalization SDK](#initialize-and-start-the-personalization-sdk).

## Initialize and Start the Personalization SDK

For sample code in Objective-C and Swift to call in your `UIApplicationDelegate -willFinishLaunchingWithOptions` implementation to initialize and start the Personalization SDK, see the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md) class documentation.

## UIKit Scene Lifecycle

Apple is transitioning UIKit apps to the scene-based lifecycle. Apps that still use only the legacy `UIApplicationDelegate` lifecycle can fail to launch when built with an SDK that enforces scene adoption. This requirement depends on the SDK you build with, not the iOS version your app runs on, so not every app running on a recent version of iOS requires migration. For migration guidance, see [Apple’s Transitioning to the UIKit scene-based life cycle](https://developer.apple.com/documentation/uikit/transitioning-to-the-uikit-scene-based-life-cycle).

## SDK 1.5.1: Campaign Preview and Design Mode

Use SDK 1.5.1, which contains the scene URL-handling and alert fixes, for campaign preview/test URLs and design-mode connection in scene-based apps.

In SDK 1.5.0, manual URL forwarding is ignored when swizzling is enabled, and the legacy alert implementation is incompatible with scenes. Migrating the app alone does not fix these preview flows. See [Test URLs on Device](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md#test-urls-on-device) for warm-launch, cold-launch, and SwiftUI forwarding examples. Scene URLs must be forwarded explicitly whether SDK swizzling is enabled or disabled.

Scene lifecycle adoption does not require enabling multiple windows. The examples below support one scene; full multi-window campaign routing is a separate feature.

This requirement does not change where you initialize Personalization. Continue to start the SDK from `UIApplicationDelegate -willFinishLaunchingWithOptions:` so that process-level initialization happens as early as possible. Configure the app’s UI in a `UIWindowSceneDelegate`, and add a scene configuration to the app’s `Info.plist`.

For storyboard-based apps, the scene configuration resembles the following example. Use `SceneDelegate` for an Objective-C class. For a Swift class, replace that value with `$(PRODUCT_MODULE_NAME).SceneDelegate`.

```xml
<key>UIApplicationSceneManifest</key>
<dict>
    <key>UIApplicationSupportsMultipleScenes</key>
    <false/>
    <key>UISceneConfigurations</key>
    <dict>
        <key>UIWindowSceneSessionRoleApplication</key>
        <array>
            <dict>
                <key>UISceneConfigurationName</key>
                <string>Default Configuration</string>
                <key>UISceneDelegateClassName</key>
                <string>SceneDelegate</string>
                <key>UISceneStoryboardFile</key>
                <string>Main</string>
            </dict>
        </array>
    </dict>
</dict>
```

UIKit can use the configuration directly from this manifest. If the app implements the configuration callback, return the same name as declared in the manifest.

Objective-C:

```
- (UISceneConfiguration *)application:(UIApplication *)application
    configurationForConnectingSceneSession:(UISceneSession *)connectingSceneSession
                                 options:(UISceneConnectionOptions *)options {
    return [[UISceneConfiguration alloc] initWithName:@"Default Configuration"
                                          sessionRole:connectingSceneSession.role];
}
```

Swift:

```
func application(
    _ application: UIApplication,
    configurationForConnecting connectingSceneSession: UISceneSession,
    options: UIScene.ConnectionOptions
) -> UISceneConfiguration {
    UISceneConfiguration(
        name: "Default Configuration",
        sessionRole: connectingSceneSession.role
    )
}
```

For apps that create their UI programmatically, create the `UIWindow` with the supplied `UIWindowScene` in `scene(_:willConnectTo:options:)`. Storyboard-based apps can let UIKit create the window and root view controller from `UISceneStoryboardFile`.

Scene-based apps receive URLs in their scene delegate; apps using the legacy app-delegate lifecycle on a supported iOS version should follow the legacy URL instructions in the Testing guide.

## User Detail

You can use other methods in the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md) class to add information about the user. In the startup example code, setting the [`[Evergage userId]`](api-reference/Evergage.md#userid) provides Personalization with the user's authenticated ID. If the user's ID is unknown at startup, you can call this method later to then send the user's ID with subsequent events.

## Next

To know more about tracking events and actions and sending them to Personalization, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md).
