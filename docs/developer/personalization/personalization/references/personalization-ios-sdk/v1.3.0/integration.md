---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5941decd5a0f9b3c45ce27850475e23350dc8b0f02a110b797b92087261d698b
title: Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.3.0/integration.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d9e1a11ad3253b7bcf2ed9fc3464a9b1ea73efcc70ce2a61f01aa019681b13b
products:
  - Salesforce Personalization
---
# Integration

## Add Your App to Your Dataset

To add your app to your dataset in the Personalization UI, do the following.

1. Log in to the Personalization UI, and choose the desired dataset.

   **note:** For an initial integration, we recommend using a non-production dataset.

2. From the left-hand menu, choose **Mobile** > **Native App Setup**.

   **note:** If this feature is disabled for your dataset, contact the Personalization support team to enable it.

3. In the **Platform** drop-down menu, select **iOS**.
4. Enter an **App Name**.
5. Enter the **Bundle ID** from Xcode. To retrieve the Bundle ID from Xcode, select the app **Target**, the **General** tab, and look under the first **Identity** section for **Bundle Identifier**.
6. Click **Create New App**.

   **important:** You can add up to 8 native apps to a single dataset. However, deleting an app doesn't free up space for a new one.

Personalization supports two modes of integration:

- [Integration with CocoaPods](#integration-with-cocoapods)
- [Direct or manual integration](#direct-or-manual-integration)

## Integration with CocoaPods

The Personalization iOS SDK is available as a static vendored XCFramework via CocoaPods version 1.10 and higher. To integrate via CocoaPods, add a dependency on the [Evergage pod](https://cocoapods.org/pods/Evergage), as shown in the following example.

```
pod 'Evergage', '1.3.0'
```

Next, proceed to [initialize and start the Personalization SDK](#initialize-and-start-the-personalization-sdk).

## Direct or Manual Integration

For a manual integration, do the following.

1. Extract the [SDK zip file](https://s3.amazonaws.com/evergage-dist/mobile-sdk/ios/evergage-sdk-ios-1.3.1.zip).
2. Drag the `Evergage.xcframework` folder from a Finder window onto the left **Project Navigator** pane in your Xcode project.
   - In the resulting **Add files** popup window:
     - Ensure **Copy items if needed** is checked. Some apps will be unable to build/archive without this step, reporting a `not found` error.
     - Ensure your app target(s) are checked.
     - Click **Finish**.
3. Clean build products and rebuild your app.

### Troubleshooting Manual Integrations

If you encounter build problems during manual integration, do the following to troubleshoot.

- In the Project navigator, click the top/root project/workspace
- For each applicable app target:
  - Click the app target under **Targets**
  - Click the **General** tab and then the **Build Settings** tab
  - Check the **Link Frameworks Automatically** setting is **YES**.
  - Under the **General** tab and **Linked Frameworks and Libraries** section, ensure the following have been added:
    - `UIKit.framework`
    - `SystemConfiguration.framework`
    - `CoreGraphics.framework`
    - `QuartzCore.framework`
    - `libz.tbd`
    - `UserNotifications.framework` (can be Optional/weak-linked)

Next, proceed to [initialize and start the Personalization SDK](#initialize-and-start-the-personalization-sdk).

## Initialize and Start the Personalization SDK

For sample code in Objective-C and Swift to call in your `UIApplicationDelegate -willFinishLaunchingWithOptions` implementation to initialize and start the Personalization SDK, see the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md) class documentation.

## User Detail

You can use other methods in the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md) class to add information about the user. In the startup example code, setting the [`[Evergage userId]`](api-reference/Evergage.md#userid) provides Personalization with the user's authenticated ID. If the user's ID is unknown at startup, you could call this method later to then send the user's ID with subsequent events.

## Next

- To know more about tracking events and actions and sending them to Personalization, see the [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md).
