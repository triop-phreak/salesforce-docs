---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10707c5805cfd9cb0fe20ad085cd5d7c4b274d15625913ea184b1955fcf5c83e
title: Character Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_character_counts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_character_counts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0aa20bdb847589bb16fad94cea0796e4fdaee00c4f500cdb043a049a1492e62
description: Learn about how character sets influence the maximum character count of messages in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Character Counts

Learn about how character sets influence the maximum character count of messages in MobileConnect.

Depending on the character sets you use, your maximum SMS message length is from 70 through 160 characters. If your message exceeds the character limit, MobileConnect breaks your message into multiple sends. The first send contains the maximum character count. The next sends contain the rest of the characters in the message batched by the maximum character count. Your message can exceed the limit due to personalization strings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note The message will be split on space character to avoid splitting words. This increases the overall message length, resulting in more segments than initially anticipated.

Single SMS messages that use any non-Global System for Mobile Communications (GSM) characters allow for 70 maximum characters. MobileConnect splits messages that exceed 70 characters into multiple parts. If you include non-GSM characters in your message, the character limit is 70, even if most of the message contains GSM characters.

## Brazil

MobileConnect deploys messages in Brazil with a maximum character count of 160, but it splits messages on the Nextel network when those messages are longer than 140 characters.

## Canada

- GSM messages: 160 characters
- GSM messages with concatenation: 153 characters
- Non-GSM messages: 70 characters
- Non-GSM messages with concatenation: 67 characters

## Latvia

Due to restrictions by Latvian carrier LMT, all messages sent into Latvia are treated as non-GSM, and the maximum character count is 70 characters regardless of message content.

## Turkey

As of February 1, 2017, Turkish carriers require that an operator code is added to the body of each SMS message sent in Turkey. This code consumes 4 characters of any SMS messages sent and lowers the maximum character to 156. The 4-digit code appended to each message doesn’t appear on the subscriber’s mobile device.