---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59bb2e10afe0634a31619f37c337667e4556ed488bc29f531cecdbd25322343e
title: Customize Fonts with the Service Chat SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/customize-fonts.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/customize-fonts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 667e838b502a1bf6ec47d5e0a8f1611844bc23d1cce91961d52b94d2e1255cd9
products:
  - Service Cloud
---

# Customize Fonts with the Service Chat SDK

There are three customizable font settings used throughout the UI: `SCFontWeightLight`, `SCFontWeightRegular`, `SCFontWeightBold`.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

You can customize three font settings used throughout the Service Chat SDK interface:

| Font Setting          | Default Value             | Samples Uses in the SDK                                                                                                                         |
| --------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `SCFontWeightLight`   | Helvetica Neue - Light    | Knowledge article cell summary, Case Management field text, Case Management submit success view, content of error messages                      |
| `SCFontWeightRegular` | Helvetica Neue            | Navigation bar, Chat text, Knowledge data category cell in detail view, Knowledge "show more" article footer, Knowledge "show more" button cell |
| `SCFontWeightBold`    | Helvetica Neue - Semibold | Knowledge category headers, Knowledge article cell title, Case Management field labels, Case Management submit button, title of error messages  |

To configure your app to use different fonts:

1.  Add new fonts to your Xcode project.

    Any new fonts must be added as a resource to your Xcode project. When adding, be sure to select **Copy items if needed**.

2.  Add new fonts to your project target.

    For each new font, add it to your project target under **Target Membership**.

    ![Target Membership for font](https://developer.salesforce.com/docs/media/service-sdk/ios-font-customization-1.png '{"class": "image-xs"}')

3.  Add the font to your app's `Info.plist`.

    You'll need to add all new fonts into a string array. Each string element of the array must be the name of each font resource file.

    If you're viewing your `Info.plist` as a **Property List**, add an Array named **Fonts provided by application**.

    If you're viewing your `Info.plist` as **Source Code**, add an array named `UIAppFonts`. For example:

    ```xml
    <key>UIAppFonts</key>
      <array>
        <string>MyCustomFont1.ttf</string>
        <string>MyCustomFont2.ttf</string>
        <string>MyCustomFont3.ttf</string>
    </array>
    ```

4.  Customize any of the _Service Chat SDK_ font values using [`SCAppearanceConfiguration`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCAppearanceConfiguration.html).

    To customize the fonts, create an [`SCAppearanceConfiguration`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCAppearanceConfiguration.html) instance, set the font descriptor for each font setting you want to change, and store the `SCAppearanceConfiguration` instance in the [`appearanceConfiguration`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(py)appearanceConfiguration>) property of the [`ServiceCloud`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html) shared instance.

    Swift Example:

    ```java
    // Create appearance configuration instance
    let config = SCAppearanceConfiguration()

    // Customize font
    let descriptor = UIFontDescriptor(fontAttributes:
        [UIFontDescriptor.AttributeName.family : "Proxima Nova"])
    config.setFontDescriptor(descriptor,
                             fontFileName: "ProximaNova-Light.otf",
                             forWeight: SCFontWeightLight)

    // Add other customizations here...

    // Save configuration instance
    ServiceCloud.shared().appearanceConfiguration = config
    ```

    Objective-C Example:

    ```java
    // Create appearance configuration instance
    SCAppearanceConfiguration *config =
        [SCAppearanceConfiguration new];

    // Customize font
    UIFontDescriptor *descriptor =
        [UIFontDescriptor fontDescriptorWithFontAttributes:@{
         UIFontDescriptorFamilyAttribute: @"Proxima Nova",
           UIFontDescriptorFaceAttribute: @"Light" }];
    [config setFontDescriptor:descriptor
                           fontFileName:@"ProximaNova-Light.otf"
                              forWeight:SCFontWeightLight];

    // Add other customizations here...

    // Save configuration instance
    [SCServiceCloud sharedInstance].appearanceConfiguration = config;
    ```

    Be sure to use the exact font descriptor attribute name and font file name for your custom font.
