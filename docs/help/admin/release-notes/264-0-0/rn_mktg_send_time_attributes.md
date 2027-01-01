---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d60c4a4bae05d9935434d94df8bb8bdb5a54a68b3116685dfac0056ce5c0dc64
title: Track and Audit Messages with Send Time Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_send_time_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_send_time_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b76171519eebaa313c38a41463d63a979e27f2c01b56a28b0e0f1c066dd2a6c6
description: Capture custom values, such as coupon codes, account numbers, or flight numbers, at the moment, a message is sent. Send time attributes store these resolved values with the send event so you can use them as report filters, segment criteria, or export fields.
products:
  - Cross Cloud
release: "264"
---
# Track and Audit Messages with Send Time Attributes

Capture custom values, such as coupon codes, account numbers, or flight numbers, at the moment, a message is sent. Send time attributes store these resolved values with the send event so you can use them as report filters, segment criteria, or export fields.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Marketing Cloud Next Growth and Advanced editions.

**Why:** Send time attributes enhance the reports you already use. Marketing Cloud Next stores each attribute value when a message is sent, but it doesn't save the message or automate processes based on the attribute values.

**How:** An admin turns on send time attributes and defines the ones your team needs. A marketer then maps each attribute to a data source in a campaign or flow message. Choose attributes that you want to filter or review in reports and audits.

#### See Also

- [_Salesforce Help:_ Set Up Send Time Attributes](https://help.salesforce.com/s/articleView?id=mktg.um_set_up_send_time_attributes.htm&type=5&language=en_US)