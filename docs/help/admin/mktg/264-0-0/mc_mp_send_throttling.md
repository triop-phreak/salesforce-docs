---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d34e207b97b7b4bf51ea791db4d1818aafe15c3cb8a32aca85cbc8f248906dd
title: Send Throttling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_send_throttling.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_send_throttling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623f87f3493505870bb0e5fed36d1616f4eb2a038f7e6280a6030e988c96d453
description: Throttling limits the maximum number of outbound messages MobilePush queues to send in a specified time period. Throttling limits a specified time period. Consider throttling if you are concerned that your internal resources won’t be able to handle the traffic caused by all the users engaging with your app.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Throttling

Throttling limits the maximum number of outbound messages MobilePush queues to send in a specified time period. Throttling limits a specified time period. Consider throttling if you are concerned that your internal resources won’t be able to handle the traffic caused by all the users engaging with your app.

Most customers throttle messages per minute. The maximum limit you can set is 999,999 messages per minute.

This setting does not mean that MobilePush sends the maximum number of messages. It means that MobilePush aims to send no more than the maximum number. This setting also does not evenly space the messages over the time period; it completes the sends and waits for the next time period to begin.

Enter a send throttle limit on the Review and Send screen when you create a push notification.