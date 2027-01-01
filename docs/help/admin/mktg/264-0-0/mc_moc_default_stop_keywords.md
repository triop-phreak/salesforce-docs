---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58b188443a86e7341e21f1636977aad51aa186906df462b4ed6d332e8e0a7f7b
title: Global STOP Keywords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_default_stop_keywords.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_default_stop_keywords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eec82c6540c7a54e9eaf4d124cfd1553028fb776d7779b91cd95482d680218df
description: "MobileConnect automatically recognizes some keywords as STOP keywords: STOP, QUIT, CANCEL, END, UNSUBSCRIBE, REVOKE, and OPT OUT. If these words occur before the first space in a message, the user is immediately unsubscribed from all keywords associated with that code."
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Global STOP Keywords

MobileConnect automatically recognizes some keywords as STOP keywords: STOP, QUIT, CANCEL, END, UNSUBSCRIBE, REVOKE, and OPT OUT. If these words occur before the first space in a message, the user is immediately unsubscribed from all keywords associated with that code.

MobileConnect recognizes these keywords as immediate requests for global unsubscription.

- STOP
- QUIT
- CANCEL
- END
- UNSUBSCRIBE
- REVOKE
- OPT OUT

If users send one of these keywords to a short or long code, they are unsubscribed immediately from all keywords associated with that code. You can use a default or custom response, but the unsubscription occurs automatically.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_example.png)

Example

By default, the sender of these example inbound messages is unsubscribed because the content prior to the first space matches an unsubscribe keyword.

- Stop sending me messages
- Unsubscribe me

By default, the sender of these inbound messages is not unsubscribed because the content prior to the first space does not match an unsubscribe keyword.

- Please stop sending me messages
- I want to unsubscribe

Use the Message Detail Report to review inbound messages that did not match any unsubscribe keywords. This report displays the raw content of the inbound messages and the mobile number from which the message originated.