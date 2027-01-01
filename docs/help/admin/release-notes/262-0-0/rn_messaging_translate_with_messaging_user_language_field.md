---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98fb14cff76c6ead3898aabb2735ef9c68bfe3785f9611bc40ab5b87508c0281
title: Translate Enhanced Chat Sessions with the Messaging User Language Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_messaging_translate_with_messaging_user_language_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_translate_with_messaging_user_language_field.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71be53da2946fe94bc2cd501e5740ff2f30b056de36b0a2d8408cfc54c901fb7
description: Your support reps can now handle multilingual conversations more accurately by routing translation settings through the Messaging User Language field. The translation component automatically detects and applies the language specified in this field, even if the user sends messages in a different language. If a user requests a switch to another language, reps can update the field directly on the record and refresh the component to continue translating in the new language. This update ensures that your reps always have the correct context and translation tools available during active chat sessions.
products:
  - Cross Cloud
release: "262"
---
# Translate Enhanced Chat Sessions with the Messaging User Language Field

Your support reps can now handle multilingual conversations more accurately by routing translation settings through the Messaging User Language field. The translation component automatically detects and applies the language specified in this field, even if the user sends messages in a different language. If a user requests a switch to another language, reps can update the field directly on the record and refresh the component to continue translating in the new language. This update ensures that your reps always have the correct context and translation tools available during active chat sessions.

**Where:** This change applies to Enhanced Chat and Enhanced Messaging. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**Who:** Users with the Real-Time Translations permission set license and the Translate Enhanced Conversations user permission.

**How:** To enable this feature, contact Salesforce Support. Salesforce automatically detects the user's language and translates the rep's reply. To change the language of a messaging session, open the session in the Omni-Channel widget. In the Information section, edit the **Messaging User Language** field.

![The Messaging User Language field in a messaging session.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_enhanced_chat_sessions_with_messaging_user_language_field.png)