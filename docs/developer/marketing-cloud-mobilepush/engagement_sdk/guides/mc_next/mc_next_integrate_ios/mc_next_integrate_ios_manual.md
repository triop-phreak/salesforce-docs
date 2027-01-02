---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb5456b0b54c3c6495a9a6607a94f422d21a3d389b7a90b98251e86276150d02
title: Add the SDK Dependencies Manually
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_manual.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_manual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc1f7a1aa384d49c98bf6d5d6a0f2bf143ad2733d29a3c430a52b7cad7a6c57
products:
  - Marketing Cloud Engagement
---
# Add the SDK Dependencies Manually

To manually add the dependencies for the Mobile App Messaging SDK in your app’s Podfile, complete these steps.

**important:** Download these frameworks only from the linked GitHub repositories.

1. Download these SDKs:
   - [`MobileAppMessagingSDK`](https://github.com/salesforce-marketingcloud/mam-core-sdk-ios)
   - [`SFMCSDK`](https://github.com/salesforce-marketingcloud/sfmc-sdk-ios)
   - [`AppGroupSDK`](https://github.com/salesforce-marketingcloud/app-group-internal-sdk)
   - [`PushFeatureSDK`](https://github.com/salesforce-marketingcloud/push-feature-sdk-ios)
   - [`InAppFeatureSDK`](https://github.com/salesforce-marketingcloud/iam-feature-sdk-ios)
   - [`InboxFeatureSDK`](https://github.com/salesforce-marketingcloud/inbox-feature-sdk-ios)
2. Copy these directories from your downloads folder to your project directory:

   - `AppGroupSDK.xcframework`
   - `InAppMessagingFeatureSDK.xcframework`
   - `InboxFeatureSDK.xcframework`
   - `MobileAppMessagingSDK.xcframework`
   - `PushFeatureSDK.xcframework`
   - `SFMCSDK.xcframework`

3. Open your application project and select the appropriate target.

   ![An Xcode project, showing a target selected](https://developer.salesforce.com/media/quickstart/configure-core-sdk-2-3.png)

4. Add `AppGroupSDK.xcframework`, `InAppMessagingFeatureSDK.xcframework`, `InboxFeatureSDK.xcframework`, `MobileAppMessagingSDK.xcframework`, `PushFeatureSDK.xcframework`, and `SFMCSDK.xcframework` to **Frameworks, Libraries, and Embedded Content** in your target’s **General** settings.

   ![The target’s General settings, showing the frameworks added to the Frameworks, Libraries, and Embedded Content section](https://developer.salesforce.com/media/quickstart/mam-manual-configure-sdk-inbox.png)

5. Add `-ObjC` to your target’s **Other Linker Flags** build settings.

   ![The Build Settings tab, showing the -ObjC option added to the Other Linker Flags section](https://developer.salesforce.com/media/quickstart/configure-the-ios-sdk-5.png)

After you add the dependencies, [configure the SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_configure.md).
