---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3db74bbb5bf928f5dec3731462d068aad2e949d909e1f9deaae5e0776ea507
title: Elevate the WhatsApp Chat Experience with Tap-Back Reactions and Message Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_messaging_whatsapp_reactions_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_whatsapp_reactions_replies.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b5a6a1c893af6789b42a3267d526ac8f4fd4e4c2e90745affa64aedf25992ca
description: Build trust with your customers by offering the standard WhatsApp features they expect. Service reps now see the emoji reactions that customers add to messages, and when a customer replies to a specific message, reps see that reply tethered to the original message it responds to. Reps get the context they need to provide faster, more personalized support.
products:
  - Cross Cloud
release: "262"
---
# Elevate the WhatsApp Chat Experience with Tap-Back Reactions and Message Replies

Build trust with your customers by offering the standard WhatsApp features they expect. Service reps now see the emoji reactions that customers add to messages, and when a customer replies to a specific message, reps see that reply tethered to the original message it responds to. Reps get the context they need to provide faster, more personalized support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Verify that your conversation data is stored in an off-platform database. To confirm where your data is stored, or to perform a data migration, contact Salesforce Customer Support. For more information, see [Messaging Object Model](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.html) and [Where Your Conversation Data Resides](https://help.salesforce.com/s/articleView?id=service.conv_transcript_where_conv_data_resides.htm&type=5&language=en_US).

**Where:** This change applies to Enhanced WhatsApp and Unified Conversational Platform (UCP) channels in Lightning Experience in Enterprise and Unlimited editions. [View supported editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**Why:** Customers expect communicating with your business on WhatsApp to feel just like chatting with their friends and family. If the experience falls short, it can erode trust. Now you can give your service reps the same conversational tools that customers use every day. When a customer reacts with a thumbs-up or replies to an earlier message, reps see exactly what the customer refers to, right in the conversation view.

**How:** Tap-back reactions and message replies are available by default in your conversation if you use Digital Engagement 2.0.

| Customer action | Within 48 hours | After 48 hours |
| --- | --- | --- |
| Tap-back reaction (emoji) | The service rep sees the original message with the reaction. | The service rep sees only the reaction, not the original message. |
| Reply to a specific message | The service rep sees the reply with the original message. | The service rep sees only the reply message, not the original message. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Service reps can't send tap-back reactions or reply to a specific customer message.

#### See Also

- [_Salesforce Help:_ Considerations for WhatsApp Channels](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_considerations.htm&type=5&language=en_US)