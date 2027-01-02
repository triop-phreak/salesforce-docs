---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 851cabf5a6ad9191b2026ad4689cdce72dc06c29547c4cb7e50c45bbaf51b08e
title: Use Einstein Bots with Chat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-sdk-ios/guides/live-agent-einstein-bots.md
canonical_url: https://developer.salesforce.com/docs/service/service-sdk-ios/guide/live-agent-einstein-bots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b3b9873f94fc8cb4262f89239189932c25e9915e683dd80dc1a02bc1f82f43f
products:
  - Service Cloud
---

# Use Einstein Bots with Chat

With Einstein Bots, you can complement your chat support experience with a smart, automated system that saves your agents time and keeps your customers happy. Once you've set up Einstein Bots in your org, the SDK automatically begins the chat experience using your bot. You can design your bot to transfer to an agent at any point.

**important:** The legacy chat product is scheduled for retirement on February 14, 2026, and is in maintenance mode until then. During this phase, you can continue to use chat, but we no longer recommend that you implement new chat channels. To avoid service interruptions to your customers, migrate to [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5) before that date. Messaging offers many of the [chat features](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) that you love plus asynchronous conversations that can be picked back up at any time. Learn about chat retirement in [Help](https://help.salesforce.com/s/articleView?id=001790618&type=1).

Before you can use Einstein Bots in your mobile app, enable and build a bot in your org. To learn more, see [Einstein Bots](https://help.salesforce.com/articleView?id=bots_service_intro.htm) in Salesforce Help. In broad strokes, you must [enable Einstein Bots](https://help.salesforce.com/articleView?id=bots_service_enable.htm), [deploy the bot to your channel](https://help.salesforce.com/articleView?id=bots_service_deploy_to_channels.htm), and [activate the bot](https://help.salesforce.com/articleView?id=bots_service_activate_bot.htm). If you want to learn about building a more robust bot, see the [Einstein Bots Developer Cookbook](https://developer.salesforce.com/docs/atlas.en-us.bot_cookbook.meta/bot_cookbook/bot_cookbook_overview.htm).

Once you've set up your bot and assigned it to your chat button, a chat session automatically starts out as a bot. The menu options, choice buttons, and persistent footer menu that you designed for your bot all appear from within the mobile chat session. These features give your customers direct ways to get what they need—fast.

![Einstein bot](https://developer.salesforce.com/docs/media/service-sdk/ios-einsteinbot.png '{"class": "image-sm"}')

You do have a few ways you can fine-tune the bot from the SDK.

| Feature Area             | Details                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Einstein Bot Avatar      | Configure the bot avatar that displays during a session with a bot. To do this, use the [`setImage`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCAppearanceConfiguration.html#/c:objc(cs)SCAppearanceConfiguration(im)setImage:compatibleWithTraitCollection:forName:>) method with the `chatBotAvatar` enum value.                                                                         |
| Einstein Bot Footer Icon | Configure the "hamburger" icon in the text entry area that launches the persistent footer menu, which is always accessible to the user. To do this, use the [`setImage`](https://developer.salesforce.com/docs/service/service-sdk-ios/guide/%3Chttps://forcedotcom.github.io/ServiceSDK-iOS/releases/api/234.1/Classes/SCAppearanceConfiguration.html#/c:objc(cs)SCAppearanceConfiguration(im)setImage:compatibleWithTraitCollection:forName:>) method with the `chatBotFooterMenu` enum value. |
