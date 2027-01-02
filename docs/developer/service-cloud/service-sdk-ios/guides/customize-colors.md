---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ca2a0da4e1ba3f0b1e3a3a247868be8959c079125806d17cb9f115e4e30e025
title: Customize Colors with the Service Chat SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/customize-colors.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/customize-colors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f52bdfed565296def37dcf4966e5c09064fe9693a68bd8678b35c5a086603f00
products:
  - Service Cloud
---

# Customize Colors with the Service Chat SDK

Customize the colors by defining the branding token colors used throughout the interface.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

To customize colors, create an `SCAppearanceConfiguration` instance, specify values for each token you want to change, and store the instance in the [`appearanceConfiguration`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(py)appearanceConfiguration>) property of the [`ServiceCloud`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html) [`sharedInstance`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCServiceCloud.html#/c:objc(cs)SCServiceCloud(cm)sharedInstance>).

In Swift:

```java
// Create appearance configuration instance
let appearance = SCAppearanceConfiguration()

// Customize color tokens
appearance.setColor(COLOR_VALUE, forName: TOKEN_NAME)

// Add other customizations here...

// Save configuration instance
ServiceCloud.shared().appearanceConfiguration = appearance
```

In Objective-C:

```java
// Create appearance configuration instance
SCAppearanceConfiguration *appearance = [SCAppearanceConfiguration new];

// Customize color tokens
[appearance setColor:COLOR_VALUE forName:TOKEN_NAME];

// Add other customizations here...

// Save configuration instance
[SCServiceCloud sharedInstance].appearanceConfiguration = appearance;
```

To support dark mode in iOS 13 and later, [specify adaptive colors](https://github.com/forcedotcom/ServiceSDK-iOS/wiki/Handling-Dark-Mode-for-iOS-13-with-the-Service-SDK) for each branding token. The following branding tokens are available for customization.

| Token Name / Swift Value / Objective-C Value                                                            | Default                                                                                                                 | Dark Mode Default                                                                                                            | Description / Sample Uses                                           |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Navigation Bar Background<br>`navbarBackground`<br>`SCSAppearanceColorTokenNavbarBackground`            | #FAFAFA ![Navigation bar background](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FAFAFA.png '{"class": "image-icon-lg"}') | #1A2129 ![Navigation bar background dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_1A2129.png '{"class": "image-icon-lg"}') | Background color for the navigation bar.                            |
| Navigation Bar Inverted<br>`navbarInverted`<br>`SCSAppearanceColorTokenNavbarInverted`                  | #010101 ![Navigation bar inverted](https://developer.salesforce.com/docs/media/service-sdk/branding_color_010101.png '{"class": "image-icon-lg"}')   | #C6CBCF ![Navigation bar inverted dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_C6CBCF.png '{"class": "image-icon-lg"}')   | Navigation bar text and icon color.                                 |
| Brand Primary<br>`brandPrimary`<br>`SCSAppearanceColorTokenBrandPrimary`                                | #007F7F ![Brand primary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_007F7F.png '{"class": "image-icon-lg"}')             | #00B4B4 ![Brand primary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_00B4B4.png '{"class": "image-icon-lg"}')             |                                                                     |
| Brand Secondary<br>`brandSecondary`<br>`SCSAppearanceColorTokenBrandSecondary`                          | #2872CC ![Brand secondary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_2872CC.png '{"class": "image-icon-lg"}')           | #0070D2 ![Brand secondary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_0070D2.png '{"class": "image-icon-lg"}')           | Used throughout the UI for button colors. Chat: Agent text bubbles. |
| Primary Brand Inverted<br>`brandPrimaryInverted`<br>`SCSAppearanceColorTokenBrandPrimaryInverted`       | #FBFBFB ![Primary inverted](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FBFBFB.png '{"class": "image-icon-lg"}')          | #FBFBFB ![Primary inverted dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FBFBFB.png '{"class": "image-icon-lg"}')          |                                                                     |
| Secondary Brand Inverted<br>`brandSecondaryInverted`<br>`SCSAppearanceColorTokenBrandSecondaryInverted` | #FCFCFC ![Secondary inverted](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FCFCFC.png '{"class": "image-icon-lg"}')        | #F7F7F7 ![Secondary inverted dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_F7F7F7.png '{"class": "image-icon-lg"}')        | Text on areas where a brand color is used for the background.       |
| Contrast Primary<br>`contrastPrimary`<br>`SCSAppearanceColorTokenContrastPrimary`                       | #000000 ![Contrast primary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_000000.png '{"class": "image-icon-lg"}')          | #E2E4E6 ![Contrast primary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_E2E4E6.png '{"class": "image-icon-lg"}')          | Primary body text color.                                            |
| Contrast Secondary<br>`contrastSecondary`<br>`SCSAppearanceColorTokenContrastSecondary`                 | #6D6D6D ![Contrast secondary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_767676.png '{"class": "image-icon-lg"}')        | #898D92 ![Contrast secondary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_898D92.png '{"class": "image-icon-lg"}')        |                                                                     |
| Contrast Tertiary<br>`contrastTertiary`<br>`SCSAppearanceColorTokenContrastTertiary`                    | #BABABA ![Contrast tertiary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_BABABA.png '{"class": "image-icon-lg"}')         | #A0A6AD ![Contrast tertiary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_A0A6AD.png '{"class": "image-icon-lg"}')         |                                                                     |
| Contrast Quaternary<br>`contrastQuaternary`<br>`SCSAppearanceColorTokenContrastQuaternary`              | #F1F1F1 ![Contrast quaternary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_F1F1F1.png '{"class": "image-icon-lg"}')       | #09121B ![Contrast quaternary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_09121B.png '{"class": "image-icon-lg"}')       | Chat: Background color.                                             |
| Contrast Inverted<br>`contrastInverted`<br>`SCSAppearanceColorTokenContrastInverted`                    | #FFFFFF ![Contrast inverted](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FFFFFF.png '{"class": "image-icon-lg"}')         | #323232 ![Contrast inverted dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_323232.png '{"class": "image-icon-lg"}')         | Page background, navigation bar, table cell background.             |
| Feedback Primary<br>`feedbackPrimary`<br>`SCSAppearanceColorTokenFeedbackPrimary`                       | #E74C3C ![Feedback primary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_E74C3C.png '{"class": "image-icon-lg"}')          | #E0A7A9 ![Feedback primary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_E0A7A9.png '{"class": "image-icon-lg"}')          | Text color for error messages.                                      |
| Feedback Secondary<br>`feedbackSecondary`<br>`SCSAppearanceColorTokenFeedbackSecondary`                 | #2ECC71 ![Feedback secondary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_2ECC71.png '{"class": "image-icon-lg"}')        | #9ACDB7 ![Feedback secondary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_9ACDB7.png '{"class": "image-icon-lg"}')        |                                                                     |
| Feedback Tertiary<br>`feedbackTertiary`<br>`SCSAppearanceColorTokenFeedbackTertiary`                    | #F5A623 ![Feedback tertiary](https://developer.salesforce.com/docs/media/service-sdk/branding_color_F5A623.png '{"class": "image-icon-lg"}')         | #FADBAE ![Feedback tertiary dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_FADBAE.png '{"class": "image-icon-lg"}')         |                                                                     |
| Overlay<br>`overlay`<br>`SCSAppearanceColorTokenOverlay`                                                | Contrast Primary (at 40% alpha)                                                                                         | #323232 ![Contrast inverted dark](https://developer.salesforce.com/docs/media/service-sdk/branding_color_323232.png '{"class": "image-icon-lg"}')         |                                                                     |

These screenshots illustrate how the branding tokens affect the UI.

Chat UI Branding:

![Chat color branding](https://developer.salesforce.com/docs/media/service-sdk/branding-chat-ios.png '{"class": "image-md"}')

## Example

The following code sample changes three of the branding tokens.

In Swift:

```java
// Create appearance configuration instance
let appearance = SCAppearanceConfiguration()

// Customize color tokens
appearance.setColor(
       UIColor(red: 80/255, green: 227/255, blue: 194/255, alpha: 1.0),
       forName: .brandPrimary)
appearance.setColor(
       UIColor(red: 74/255, green: 144/255, blue: 226/255, alpha: 1.0),
       forName: .brandSecondary)
appearance.setColor(
       UIColor(red: 252/255, green: 252/255, blue: 252/255, alpha: 1.0),
       forName: .brandSecondaryInverted)

// Save configuration instance
ServiceCloud.shared().appearanceConfiguration = appearance
```

In Objective-C:

```java
// Create appearance configuration instance
SCAppearanceConfiguration *appearance = [SCAppearanceConfiguration new];

// Customize color tokens
[appearance setColor:[UIColor colorWithRed: 80/255
                                     green: 227/255
                                      blue: 194/255
                                     alpha: 1.0]
             forName:SCSAppearanceColorTokenBrandPrimary];
[appearance setColor:[UIColor colorWithRed: 74/255
                                     green: 144/255
                                      blue: 226/255
                                     alpha: 1.0]
             forName:SCSAppearanceColorTokenBrandSecondary];
[appearance setColor:[UIColor colorWithRed: 252/255
                                     green: 252/255
                                      blue: 252/255
                                     alpha: 1.0]
             forName:SCSAppearanceColorTokenBrandSecondaryInverted];

// Save configuration instance
[SCServiceCloud sharedInstance].appearanceConfiguration = appearance;
```

For an example of how to specify adaptive colors that work with the dark mode feature that was introduced in iOS 13, see [Handling Dark Mode for iOS 13 with the Service SDK](https://github.com/forcedotcom/ServiceSDK-iOS/wiki/Handling-Dark-Mode-for-iOS-13-with-the-Service-SDK).
