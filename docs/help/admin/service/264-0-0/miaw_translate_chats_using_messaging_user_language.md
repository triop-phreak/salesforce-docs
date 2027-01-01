---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 341697d7cae8a13774b1a6ef14bfa5fc98b170d820226af117bbd2a68422717d
title: Translate Chats Dynamically Using the Messaging User Language
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/miaw_translate_chats_using_messaging_user_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.miaw_translate_chats_using_messaging_user_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2afcc9ad0f80e019fca5f332e240b12d179324edf0125558606eb4983d42493
description: Salesforce Enhanced Web Chat uses the Messaging User Language field on the Messaging Session record to drive real-time chat translations. When the field has a value, translation uses that language instead of detecting the language from the customer's messages. If a customer asks to switch languages mid-conversation, support reps can update the field and refresh the conversation to change the translation language without ending the chat session. Control which users can view and edit the field with field-level security on the Messaging User Language field of the Messaging Session object.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Translate Chats Dynamically Using the Messaging User Language

Salesforce Enhanced Web Chat uses the Messaging User Language field on the Messaging Session record to drive real-time chat translations. When the field has a value, translation uses that language instead of detecting the language from the customer's messages. If a customer asks to switch languages mid-conversation, support reps can update the field and refresh the conversation to change the translation language without ending the chat session. Control which users can view and edit the field with field-level security on the Messaging User Language field of the Messaging Session object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Key Benefits

- Accurate initial alignment: When the Messaging User Language field has a value, translation uses that language even if the customer's first message is in a common language like English.
- Mid-session flexibility: Support reps can update the customer's language preference from the console to change the translation output language.
- Improved rep efficiency: Reps don't need to end sessions or transfer customers to different queues to change languages.

To turn on this feature, from Setup, go to the Real-Time Translations page and turn on Use Preferred End User Language. Conversation Translation must be enabled. Then add the Messaging User Language field to your Messaging Session page layout or Lightning record page, and give support reps edit access to the field.

## Handle Initial Inbound Translations

When a customer starts a chat, translation uses the language in the Messaging User Language field on the messaging session.

1. Open the Omni-Channel widget and accept the incoming chat request.
2. On the messaging session record, view the customer's language in the **Messaging User Language** field.
3. Verify that the chat feed conversation component automatically configured itself to the detected language.
4. Click **Translate** to view the customer's messages in your local language and automatically translate your replies into theirs.

If the Messaging User Language field is empty, translation detects the language from the customer's messages. After the language is detected, it stays the same for the conversation until the rep refreshes the conversation.

## Change the Translation Language Mid-Conversation

If a customer asks to converse in a diﬀerent language during an active session, manually update the Messaging User Language field on the messaging session. Editing the Language field on the Messaging End User record doesn't change the language of an active session.

1. On the messaging session record, locate the **Messaging User Language** field.
2. Click the Edit icon next to the language.
3. Select the customer's new preferred language from the dropdown.
4. Click **Save**.
5. In the conversation feed, click **Refresh** on the translation component.
6. After the translation tool updates to reflect the new language, click **Translate** to continue the conversation in the newly selected language.