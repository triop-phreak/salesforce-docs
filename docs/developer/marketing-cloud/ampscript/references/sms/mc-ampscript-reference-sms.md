---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7121c3106b4620ae25724056bf259a166e6d6f2b7e406d5fa62543965d23d768
title: AMPscript SMS Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/sms/mc-ampscript-reference-sms.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc0fcf48b1d11d5aeaeee10a12d5ae55e7ef0d5a01c8c67c62dd31690f813844
products:
  - Marketing Cloud Engagement
---
# AMPscript SMS Functions

Use the SMS AMPscript functions to manage SMS conversations with your contacts.

This table lists all of the AMPscript functions related to SMS messaging. The value in the Engagement column indicates whether Marketing Cloud Engagement supports the function. The value in the Next column indicates whether Marketing Cloud Next supports the function.

| Function Name                                                                                      | Description                                                                  | Engagement  | Next       |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------- | ---------- |
| [CreateSmsConversation()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-create-sms-conversation.md)                   | Creates an SMS conversation.                                                 | ✅&nbsp;Yes | ❌&nbsp;No |
| [EndSmsConversation()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-end-sms-conversation.md)                         | End an active SMS conversation.                                              | ✅ Yes      | ❌ No      |
| [SetSmsConversationNextKeyword()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-set-sms-conversation-next-keyword.md) | Sets the keyword in an SMS conversation.                                     | ✅ Yes      | ❌ No      |
| [Msg()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-msg.md)                                                         | Returns the body of an incoming message.                                     | ✅ Yes      | ❌ No      |
| [Noun()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-noun.md)                                                       | Returns a word from an incoming message based on its position.               | ✅ Yes      | ❌ No      |
| [Nouns](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-nouns.md)                                                       | Returns all of the message content after the keyword in an incoming message. | ✅ Yes      | ❌ No      |
| [Verb](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-verb.md)                                                         | Returns the keyword from an incoming message.                                | ✅ Yes      | ❌ No      |
| [MMS_Content_URL()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sms/mc-ampscript-reference-sms-mms-content-url.md)                                 | Returns the URL of a content item from an inbound MMS message.               | ✅ Yes      | ❌ No      |
