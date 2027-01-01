---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c96cd35ae4adf0aee0d15fd87a77b5acaa37daf998a8bf8b6c1f78eef7bca01
title: Send Blockouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_send_blockouts_in_your_mobilepush_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_send_blockouts_in_your_mobilepush_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 199d6c21432a279c34cd9936290f25e2e2ed15238445c00505317fc26088ab9c
description: A send blockout is a period during which your MobilePush account does not send immediate outgoing messages. This feature prevents you from beginning an immediate send or scheduling a message from the UI to be sent during a specified send blockout period. Use this feature to prevent contacts from receiving messages at inopportune times, such as when they are asleep.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Blockouts

A send blockout is a period during which your MobilePush account does not send immediate outgoing messages. This feature prevents you from beginning an immediate send or scheduling a message from the UI to be sent during a specified send blockout period. Use this feature to prevent contacts from receiving messages at inopportune times, such as when they are asleep.

Send blockout periods are set at the account level based on the time zone set at the user level. The blockout period only uses the user-level time zone and not message-specific time zones when determining whether to send a message.

Sends do not pause at the send blockout. For example, if your send starts at 9 PM and takes two hours, and your send blockout starts at 10 PM, the send continues until 11 PM, into the send blockout period.

Any send blockout time specified in the MobilePush app does not affect sends triggered by API calls, Journey Builder, Automation Studio, or location-based activities. Specify blockout times separately on the API call for your message. Any messages triggered during an API send blockout window will send after the send blockout period elapses.

- **[Set a MobilePush Send Blockout](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_set_a_send_blockout.htm&release=264.0.0&type=5)**  
    Set a send blockout in MobilePush. Any existing send blockouts display in the Send Blockout section of the MobilePush Setup.
- **[Edit a MobilePush Send Blockout](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_edit_a_send_blockout.htm&release=264.0.0&type=5)**  
    Edit a send blockout in MobilePush to enable or disable it, or to change the times of the blockout.