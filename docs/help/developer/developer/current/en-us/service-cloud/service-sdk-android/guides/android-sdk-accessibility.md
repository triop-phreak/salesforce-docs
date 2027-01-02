---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6842e7c407fe97638a669159c29db3465c51c4cfb68939a3880fe0f792e175fb
title: Accessibility with the Service Chat SDK for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-sdk-accessibility.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-sdk-accessibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08e12f5d81df33d378baee6e6223af18e1d994c52aa87a76d292fad879eee601
products:
  - Service Cloud
---

# Accessibility with the Service Chat SDK for Android

The Service Chat SDK is accessible to customers that use a screen reader. Depending on your needs, you can also change some settings to expand accessibility.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

## Disable the Minimized View in Chat

By default, a chat session starts out as a minimized, thumbnail view that you tap to open. This minimized view is not optimal for accessibility because a visually impaired person could have trouble locating the thumbnail. To improve accessibility, we suggest starting the session in the full-screen view. When building the [`ChatUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.html) object, set `defaultToMinimized` to `false`.

```java
ChatUIConfiguration uiConfig = new ChatUIConfiguration.Builder()
  .chatConfiguration(chatConfiguration)
  .defaultToMinimized(false)
  .build();
```

See [Quick Setup: Chat in the Service Chat SDK](https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-chat-basic-setup.md).

## Contrast Ratio Considerations

By default, we brand the SDK using a 4.2 contrast ratio. You can customize the colors to increase this contrast ratio.

See [Customize Colors with the Service Chat SDK](https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-customize-colors.md).

## Known Issues

- Chat: A screen reader doesn’t read the event text when an agent invites another agent to the chat session.
