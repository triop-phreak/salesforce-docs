---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee32743a5c2912cd4636393e8b4f78796c6777ac15bce81c3b88a955845a08bd
title: Send Blockouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_send_blockouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_send_blockouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 674ae715d26b9333cf0e83d3794e642917c0964ec279698878b99b0d09394f4c
description: Set a period during which your MobileConnect account doesn’t send outgoing messages, such as when subscribers might be asleep. This feature prevents you from scheduling sends or beginning an immediate send during a specified send blockout period.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Blockouts

Set a period during which your MobileConnect account doesn’t send outgoing messages, such as when subscribers might be asleep. This feature prevents you from scheduling sends or beginning an immediate send during a specified send blockout period.

MobileConnect prevents you from sending immediately during the send blockout, based on the time zone set for your account within Marketing Cloud Engagement. MobileConnect also prevents you from scheduling a send that starts during the send blockout in any time zone. Sends don’t pause at the send blockout. For example, if your send starts at 9 PM and takes two hours, and your send blockout starts at 10 PM, the send continues into the send blockout time period until 11 PM.

Any send blockout time specified in the MobileConnect app doesn’t affect sends conducted using [MobileConnect API calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_sms/postMessageContactSend.html). Specify blockout times separately on the API call for your message. Any messages triggered during an API send blockout window occur after the send blockout period elapses. If you attempt to send during the blockout window, the message is scheduled to send one second after the blockout window ends.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

In Journey Builder, a send blockout window completely prevents messages from sending. Messages don’t queue for sending at a later time. Send blockouts set in Journey Builder are independent of send blockouts set in MobileConnect. Journey Builder doesn't honor blockouts set in MobileConnect.

In Journey Builder, when you set a send blockout window for an SMS activity, the displayed current account time doesn't automatically adjust for Daylight Savings Time (DST).

- **[Set a Send Blockout in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_set_a_send_blockout.htm&release=264.0.0&type=5)**  
    Set the send blockout for Marketing Cloud Engagement.
- **[Edit a Send Blockout in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_edit_a_send_blockout.htm&release=264.0.0&type=5)**  
    Enable, disable, or change the start and end times of your send blockout for Marketing Cloud Engagement.