---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 823301ca34001d71f8b301855e51cd2f70cdde854e12dd890c2428c558135b4e
title: In-App Messaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_in-app_messages/mc_next_in-app_messages.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_in-app_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c94eb38bc1384df294211fe7fe0c24a76ecd37c7ebb994348a857f774509e997
products:
  - Marketing Cloud Engagement
---
# In-App Messaging

Use in-app messaging to deliver relevant, personalized messages to your app users, even if they haven’t enabled push notifications. In-app messages are engaging full-screen, modal, or banner messages that appear when your users use your app.

To ensure that your app has the latest in-app message data when it comes to the foreground, the SDK loads in-app messages and prepares them for presentation at the top of your app’s view stack. Only one message is displayed each time the app comes into the foreground. Depending on how you configure your app, you can trigger the SDK to download in-app messages in the background.

**note:** You can send in-app messages by using Journey Builder. See _Salesforce Help_: [Create an In-App Message Activity in Journey Builder](https://help.salesforce.com/articleView?id=mktg.mc_jb_configure_inapp_in_journey_builder.htm).
