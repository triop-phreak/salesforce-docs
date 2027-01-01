---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 845483af8bfaf97fd205570ddddd027f53ec36993cddeed6e52fe06d5a90c93c
title: Create and Send an Inbox 2.0 Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_and_send_inbox_2_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_and_send_inbox_2_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e4625ffe221a002cb5e7ea561d830c6b3895db419e76fcf3fb1622f72bc9846
description: Use the Inbox 2.0 messages in MobilePush to deliver a persistent message with or without a CloudPage. This method creates an inbox message that includes a title, subtitle, message, and optional calls to action (CTA).
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create and Send an Inbox 2.0 Message

Use the Inbox 2.0 messages in MobilePush to deliver a persistent message with or without a CloudPage. This method creates an inbox message that includes a title, subtitle, message, and optional calls to action (CTA).

When working with Inbox 2.0 messages, keep these considerations in mind:

- Inbox 2.0 is compatible with SDK versions 9.0 and later. If the CTA is a CloudPage, the Inbox 2.0 message also offers a fallback option for devices running SDK versions earlier than 9.0.
- App inbox sending must be enabled via the MobilePush SDK. By default, an End Date is automatically set for 3 months. You can set the End date to a maximum of 1 year.
- If you copy an existing inbox message, be sure to update the End Date to reflect your desired message parameters.

1. In MobilePush, click **Create Message**.
2. Select the Inbox template, and then select **Inbox 2.0**.
3. Enter a name for the message.
4. Select the app to associate with the message.
5. Select the send method.
    - **Schedule**—Send immediately or at a specified time.
    - **API Triggered**—Send based on an external API call.
    - **Inbox - Automation**—Send as part of an automation in Automation Studio.
    - **Interaction**—Send as part of a journey.
6. Select the push method.
    - **Alert + Inbox**—Send a push alert to the device and a message to the app inbox that directs the consumer to a mobile-optimized page. Each push alert consumes two MobilePush messages.
    - **Inbox Only**—Send a message that directs the consumer to a mobile-optimized page to the app inbox.
7. Select or create the audience. To send only to contacts who meet certain criteria, [create a filtered list](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_filtered_list.htm&release=264.0.0&type=5 "A filtered list is a list of contacts who are filtered based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In MobilePush for Marketing Cloud Engagement, you can use a filtered list to send push messages to a specific audience based on their demographics, such as age, gender, or interests.") or [create a data extension](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions_manage.htm&language=en_US) in Contact Builder.
    - **Contact List**—Drag the selected contact lists to the Targeted and Excluded boxes on the right, and click **Save**.
    - **Data Extension**—Drag the selected data extensions to the Targeted and Excluded boxes on the right, and click **Save**.
        
        When a subscriber is listed in multiple targeted data extensions, personalization can be pulled from either data extension. The order in which the personalization is chosen can’t be guaranteed, and it can differ every time you send a message.
8. If you select **Alert + Inbox** as the method, create a push notification.
    1. Enter the push alert title, subtitle, and message content. To personalize the content of the message, select contact attributes from the personalization dropdown menu.
9. Configure customizations for your message:
    1. [Add media to your message](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_rich_notification.htm&release=264.0.0&type=5 "Create rich notifications in MobilePush for Marketing Cloud Engagement. Rich notifications include images, video, or sound. If the device cannot load the image, video, or sound, the notification displays without the media. iOS devices must use iOS 10 or later to receive rich notifications. Apple and Google control rich notification dimensions and scaling.").
    2. If you enabled Interactive Notifications, select which notifications to use.
    3. If you enabled Custom Keys for your app, enter the key values. To insert unique keys based on Contact attributes or campaigns, you can include an AMPscript value in the Custom Key text fields.
10. To create your inbox message, enter the inbox subject line. Optionally, enter the subtitle and the message body.
11. If you select **Inbox Only** for the push method and CloudPage as your CTA, choose a send option:
    - **Send same subject and CloudPage**—Send the same inbox message to older SDK devices, requiring no extra setup.
    - **Send Only to New SDK Devices**—The inbox message only goes to devices with SDK versions 9.0 and later. Devices with SDK versions 8.0 and earlier won't receive the notification.
    - **Send New Message**—Create a separate message for devices with SDK versions 8.0 and earlier, with a different subject and CloudPage.
12. Select the call to action (CTA).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d22809e256-option" id="d22809e260">CloudPage</th><td style="vertical-align:top;" headers="d22809e256-desc d22809e260">Allows you to link the message directly to a CloudPage created within Marketing Cloud.</td></tr><tr class=""><th style="vertical-align:top;" headers="d22809e256-option" id="d22809e269">App URL/ Web URL</th><td style="vertical-align:top;" headers="d22809e256-desc d22809e269">Allows you to redirect users to an external URL or another page within the app.</td></tr><tr class=""><th style="vertical-align:top;" headers="d22809e256-option" id="d22809e278">None</th><td style="vertical-align:top;" headers="d22809e256-desc d22809e278">No further action is required.</td></tr></tbody></table>
    
    If you select App URL/ Web URL or None as your CTA, the message is delivered only to devices running SDK version 9.0 and later.
13. For a repeatable message type, such as Automation or Journey Builder, override an existing inbox message with each send by selecting **Yes** on Replace Inbox message. To add a message to the inbox with each send, select **No**.
14. Specify how long the message remains in the app inbox.
15. Schedule or send the message.

#### See Also

- [Configure Inbox Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_inbox_in_journey_builder.htm&language=en_US)