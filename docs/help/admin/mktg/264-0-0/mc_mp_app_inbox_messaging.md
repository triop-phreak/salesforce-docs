---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 541d815f4725b735082e46bbc46dcdc368447668447e412fdcd621dca2bdb952
title: App Inbox Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_app_inbox_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_app_inbox_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 711942f817dc699f1f27839ba311ecd493a857f2ae5719c2674bece037a47a19
description: Send a message that downloads to your app's inbox on recipients' mobile devices until you set it to expire. First, create the CloudPage and ask your mobile app developer to turn on the app inbox via MobilePush SDK. Then, create an Inbox 1.0 or Inbox 2.0 message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# App Inbox Messaging

Send a message that downloads to your app's inbox on recipients' mobile devices until you set it to expire. First, create the CloudPage and ask your mobile app developer to turn on the app inbox via MobilePush SDK. Then, create an Inbox 1.0 or Inbox 2.0 message.

## Inbox Message Options

- **Alert + Inbox** sends a push alert to the device and a message to the app inbox that directs the consumer to a mobile-optimized page. Push alerts increase your MobilePush message consumption.
- **Inbox Only** sends a message to the app inbox that directs the consumer to a mobile-optimized page.

## Key Facts

- App inbox messages download to the device when the user opens the app.
- The device owns the inbox message, not the contact. If someone uninstalls and reinstalls the app, the messages aren't restored.
- To open the call to action as a CloudPage, web link, or app link, ask your app developer to implement a URL handler in your app.
- Devices with SDK versions 9.0 and later don't fetch app inbox messages that they've already received.
- If an app inbox message includes AMPscript in any field, including custom key-value pairs, a device with SDK version 9.0 or later processes the AMPscript when it first receives the message. If the AMPscript value changes, the device doesn't process the update because it doesn’t fetch already received messages. As a result, the device continues to show the older values.

- **[Create and Send an Inbox 1.0 Message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_and_send_an_inbox_message.htm&release=264.0.0&type=5)**  
    Use Inbox 1.0 messages in MobilePush to send a persistent message along with a CloudPage. This method creates a standard inbox message that includes a title and a CloudPage link.
- **[Create and Send an Inbox 2.0 Message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_and_send_inbox_2_message.htm&release=264.0.0&type=5)**  
    Use the Inbox 2.0 messages in MobilePush to deliver a persistent message with or without a CloudPage. This method creates an inbox message that includes a title, subtitle, message, and optional calls to action (CTA).

#### See Also

- [Customize Push Notification Functionality for Android Apps](https://developer.salesforce.com/docs/marketing/mobilepush/guide/customize-push-notifications-android.html)
- [Handle Messages with a URL on iOS](https://developer.salesforce.com/docs/marketing/mobilepush/guide/customize-push-notifications-ios.html#handle-urls)