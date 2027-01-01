---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 211c3adda0cc34c0504c4ecb8c8f0c93b707255bb5de6254015c92127b770262
title: SMS Message Length in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_sms_message_length.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_message_length.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3885586290853dbd25f108439237a272683ec47af9c45ae8bb7e311c36c718
description: To avoid sending multiple messages and using extra message credits, be mindful of the length of your SMS message. When you exceed the character limit for a single message, the message count increases. Using non-GSM characters, links, or merge fields increases message length.
products:
  - Marketing
release: "264"
---
# SMS Message Length in Marketing Cloud Next

To avoid sending multiple messages and using extra message credits, be mindful of the length of your SMS message. When you exceed the character limit for a single message, the message count increases. Using non-GSM characters, links, or merge fields increases message length.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

When you edit an SMS message, the Character Count and Message Count fields update as you work. Use these values to monitor the length of your message.

![SMS Message settings panel highlighting Character Count and Message Count.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_sms_message_length.png)

## Character Count

The Character Count field tracks the number of characters in your message compared to the limit, which changes based on the message encoding. SMS messages can be encoded with GSM or Unicode characters.

The Global System for Mobile Communications (GSM) is used for most Latin-based languages and includes characters such as digits 0–9 and common punctuation marks. When you include these characters, the message is encoded as GSM-7, and the character limit is 160.

The Unicode Standard supports a wide variety of characters including emoji, technical or academic symbols, and characters from non-Latin languages such as Chinese and Arabic. If you include Unicode or other non-GSM characters in your message, the message is encoded as UCS-2, and the character limit decreases to 70. If your message contains any Unicode character, the encoding is UCS-2. To find out how many Unicode characters are in your message, check the non-GSM characters field.

When your message exceeds the character limit, it's split into multiple segments. A 6-byte header is then added to each segment, which reduces the character limit to 153 for GSM and 67 for UCS-2. For example, a 153-character message with one non-GSM character will be sent as three separate segments when encoded as UCS-2.

## Message Count

When your message exceeds the character limit, the message count increases and more message credits are spent.

Multiple SMS messages are usually delivered together as one continuous message. However, some factors, such as the sender code, the recipient’s carrier, or location, can prevent concatenation. When concatenation isn’t supported, your recipient receives multiple messages instead of one continuous message.

## Considerations for Message Length

When you include merge fields in the format `{!...}`in your SMS message, the character count is hidden. Because merge fields don't resolve until send time, the actual character count varies. When you include links, the character and message count values are approximate.

When your message includes Handlebars or AMPscript code, including merge fields, character count, message count, and non-GSM characters are hidden. Because this code doesn't resolve until send time, the final length can't be estimated and the actual count varies.

Links also vary at send time. If you set up a branded URL shortening domain, the length of the link depends on the length of your custom domain. Otherwise, links use the default shortened domain, and the character count estimates an increase of 28 characters. To minimize the character count, always enable Shorten links for tracking clickthrough rates.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

You personalize your message and include the First Name merge field, which adds approximately 10 characters to your message.

Hey {!$unifiedIndividual.ssot\_\_FirstName\_\_c}! Check out our new products. Text STOP to opt out. (65/160 characters)

When you send the message, the merge field resolves, and the actual character count for the message varies depending on each recipient’s first name:

Hey Leo! Check out our new products. Text STOP to opt out. (58/160 characters)

Hey Veronica! Check out our new products. Text STOP to opt out. (63/160 characters)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

You personalize your message with a handlebars expression. The character count, message count, and non-GSM characters are hidden because the expression resolves at send time.

Hey {{$unifiedIndividual.ssot\_\_FirstName\_\_c}}! Check out our new products. Text STOP to opt out.

When you send the message, the expression resolves:

Hey Leo! Check out our new products. Text STOP to opt out. (58/160 characters)

Hey Veronica! Check out our new products. Text STOP to opt out. (63/160 characters)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

You personalize your message with an AMPscript expression. The character count, message count, and non-GSM characters are hidden because the expression resolves at send time.

Hey %%=v(@firstName)=%%! Check out our new products. Text STOP to opt out.

When you send the message, the expression resolves:

Hey Leo! Check out our new products. Text STOP to opt out. (58/160 characters)

Hey Veronica! Check out our new products. Text STOP to opt out. (63/160 characters)

#### See Also

- [Branded Domain](https://help.salesforce.com/s/articleView?id=mktg.um_set_up_branded_domain.htm&language=en_US)