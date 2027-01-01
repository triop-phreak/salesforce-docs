---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cca70e0aa2a852a229a1ad96c7f52a2058797f8075ae0a4c8ac93938704c99c4
title: Configure an Existing Content Builder Push Notification in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_configure_cb_push_in_jb.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_cb_push_in_jb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6394c2643d671b522d018d3da59ee41d69cbe3018b0944280f22f60a7b46d06d
description: Use the push notification activity to power Journey Builder push notification sends to Marketing Cloud Engagement contacts in a journey. You can add push notifications that you created in Content Builder to a Journey Builder Push activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure an Existing Content Builder Push Notification in Journey Builder

Use the push notification activity to power Journey Builder push notification sends to Marketing Cloud Engagement contacts in a journey. You can add push notifications that you created in Content Builder to a Journey Builder Push activity.

1. In Journey Builder, drag the **Push Notification** activity to the canvas.
2. Click the **Push Notification** activity, and add a name and description.
3. Click **Select Message**, and select the type of message: Content Builder or MobilePush Messages.
    
    MobilePush Messages are the legacy messages of Journey Builder push notifications that were created in the MobilePush app. Push notifications are now created in Content Builder and can be selected from the Content Builder tab in the push notification activity in Journey Builder.
4. Select the message to send.
5. Click **Message Configuration**.
6. Select the app you want to use.
7. Click **Summary**.
8. For a subscriber-level preview for your message, click **Subscriber Preview**.
9. Click **Done**.

Referencing other Content Builder content in blocks returns table and HTML wrappers instead of text. To reference this content, use code snippets. See [ContentBlockbyID](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.html).