---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e10a751fe9d1da1515fd29acf2653bdb18aa92ac5e232996db4a80a066babf0c
title: Store a WhatsApp Business-Scoped User ID in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_wa_bsuid.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_wa_bsuid.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 484b12585972504c2e4b0049f7dcdf1b3a82bf6ee848d1189b8c724da55c936e
description: To align with Meta’s privacy improvement that allows WhatsApp users to optionally select a username and hide a phone number, we store the username in a new MessagingEndUser object field. Find this new username, known as a Business-Scoped User ID (BSUID), in the MessagingExternalUserKey field. Previously, WhatsApp users were identified by their phone number, which continues to reside in the MessagingPlatformKey field.
products:
  - Cross Cloud
release: "262"
---
# Store a WhatsApp Business-Scoped User ID in Salesforce

To align with Meta’s privacy improvement that allows WhatsApp users to optionally select a username and hide a phone number, we store the username in a new MessagingEndUser object field. Find this new username, known as a Business-Scoped User ID (BSUID), in the MessagingExternalUserKey field. Previously, WhatsApp users were identified by their phone number, which continues to reside in the MessagingPlatformKey field.

**Where:** This change applies to Enhanced WhatsApp channels. [View supported editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**When:** As early as June 2026, businesses can send messages to a user’s BSUID if the user’s phone number isn't available. The rollout date varies by country, so see the WhatsApp documentation for details.

#### See Also

- [_Salesforce Release Notes:_ Get Ready for WhatsApp Username Changes](https://help.salesforce.com/s/articleView?id=release-notes.rn_bsuid.htm&language=en_US)
- [_WhatsApp Documentation:_ Business-scoped user IDs](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids/)
- [_Salesforce Developer Documentation:_ MessagingEndUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingenduser.htm)