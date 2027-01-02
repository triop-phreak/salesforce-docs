---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6206d342a3b37fd794cf3a10fc2765a3713623d11ca1de7b087898de9bdf2ea
title: Use Einstein Bots with Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-android/guides/android-chat-einstein-bots.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-android/guide/android-chat-einstein-bots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11edc74c27750940485eae340ee9f84e798df0a625abc8fcfe751a540a0d46eb
products:
  - Service Cloud
---

# Use Einstein Bots with Chat

With Einstein Bots, you can complement your chat support experience with a smart, automated system that saves your agents time and keeps your customers happy. Once you've set up Einstein Bots in your org, the SDK automatically begins the chat experience using your bot. You can design your bot to transfer to an agent at any point.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Before you can use Einstein Bots in your mobile app, enable and build a bot in your org. To learn more, see [Einstein Bots](https://help.salesforce.com/articleView?id=bots_service_intro.htm) in Salesforce Help. In broad strokes, you must [enable Einstein Bots](https://help.salesforce.com/articleView?id=bots_service_enable.htm), [deploy the bot to your channel](https://help.salesforce.com/articleView?id=bots_service_deploy_to_channels.htm), and [activate the bot](https://help.salesforce.com/articleView?id=bots_service_activate_bot.htm). If you want to learn about building a more robust bot, see the [Einstein Bots Developer Cookbook](https://developer.salesforce.com/docs/atlas.en-us.bot_cookbook.meta/bot_cookbook/bot_cookbook_overview.htm).

Once you've set up your bot and assigned it to your chat button, a chat session automatically starts out as a bot. The menu options, choice buttons, and persistent footer menu that you designed for your bot all appear from within the mobile chat session. These features give your customers direct ways to get what they need—fast.

![Einstein bot](https://developer.salesforce.com/docs/media/service-sdk/android-einsteinbot.png '{"class": "image-sm"}')

You do have a few ways you can fine-tune the bot from the SDK.

## Einstein Bot Avatar

Configure the bot avatar that displays during a session with a bot. To do this, add your `Drawable` to the [`ChatUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.html) builder using the [`chatBotAvatar`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#chatBotAvatar(int)>) method.

```java
final ChatUIConfiguration.Builder uiConfigBuilder =
  new ChatUIConfiguration.Builder();
uiConfigBuilder.chatBotAvatar(R.drawable.my_chatbot_avatar);
uiConfigBuilder.build();
```

## Einstein Bot Banner

Configure the banner that displays during a session with a bot. To do this, add your Layout to the [`ChatUIConfiguration`](https://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.html) builder using the [`enableChatBotBanner`](https://developer.salesforce.com/docs/service/service-sdk-android/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-Android/releases/chat/4.3.1/api/reference/com/salesforce/android/chat/ui/ChatUIConfiguration.Builder.html#enableChatBotBanner(int)>) method.

```java
final ChatUIConfiguration.Builder uiConfigBuilder =
  new ChatUIConfiguration.Builder();
uiConfigBuilder.enableChatBotBanner(R.layout.my_chatbot_banner);
uiConfigBuilder.build();
```
