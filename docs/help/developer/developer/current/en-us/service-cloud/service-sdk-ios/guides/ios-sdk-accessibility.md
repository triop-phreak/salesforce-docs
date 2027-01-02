---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 300afd088d771efd8cd89f26d198b68cb6944cf7a6122c23f0cce14a258c6938
title: Accessibility with the Service Chat SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/ios-sdk-accessibility.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/ios-sdk-accessibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2405d91f6a3ed919c5388eeebd16b949a8d5a51029c0a0e2c5aa1df60165f723
products:
  - Service Cloud
---

# Accessibility with the Service Chat SDK for iOS

The Service Chat SDK is accessible to customers that use a screen reader. Depending on your needs, you can also change some settings to expand accessibility.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Disable the Minimized View in Chat

By default, a chat session starts out as a minimized, thumbnail view that you tap to open. This minimized view is not optimal for accessibility because a visually impaired person could have trouble locating the thumbnail. To improve accessibility, we suggest starting the session in the full-screen view. When creating the [`SCSChatConfiguration`](https://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCSChatConfiguration.html) object, set `allowMinimization` and `defaultToMinimized` to `false`.

```java
let config = SCSChatConfiguration(liveAgentPod: "YOUR_POD_NAME",
                                  orgId: "YOUR_ORG_ID",
                                  deploymentId: "YOUR_DEPLOYMENT_ID",
                                  buttonId: "YOUR_BUTTON_ID")

config?.allowMinimization = false
config?.defaultToMinimized = false
```

See [Configure a Chat Session](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/configure-lac-session.md).

## Contrast Ratio Considerations

By default, we brand the SDK using a 4.2 contrast ratio. You can customize the colors to increase this contrast ratio.

See [Customize Colors with the Service Chat SDK](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/customize-colors.md).

## Dynamic Text Warning

When changing the iOS text size, the Apple Accessibility Inspector displays the following warning: “Dynamic Text font sizes are unsupported.” Dynamic text is supported, but it requires restarting the app after changing the font size.
