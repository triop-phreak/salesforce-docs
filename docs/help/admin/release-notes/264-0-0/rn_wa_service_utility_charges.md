---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b985f9655c7b6c92b19ff4a3f997026e9b2f2bc250daa6aa87856fd12f7a4715
title: Plan for WhatsApp Service and Utility Message Charges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_wa_service_utility_charges.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_wa_service_utility_charges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 915fdcf2e945c11815ac0b5aeef39885b434f1c6a7b7d54144cdc3adf4097180
description: Effective November 2, 2026, WhatsApp service messages and utility template messages delivered during the 24-hour customer service window consume Salesforce Message Credits. Previously, these messages were free during an open customer service window. Credit consumption is based on the message category multiplier and the recipient's country code, and Digital Wallet reflects the updated charges.
products:
  - Cross Cloud
release: "264"
---
# Plan for WhatsApp Service and Utility Message Charges

Effective November 2, 2026, WhatsApp service messages and utility template messages delivered during the 24-hour customer service window consume Salesforce Message Credits. Previously, these messages were free during an open customer service window. Credit consumption is based on the message category multiplier and the recipient's country code, and Digital Wallet reflects the updated charges.

**Where:** This change applies to Enhanced WhatsApp in Lightning Experience in Enterprise and Unlimited editions for Service or Sales with the Digital Engagement add-on or the Agentforce Contact Center Digital add-on, and in Developer Edition. [View supported editions for Messaging](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US&type=5).

**When:** These pricing changes take effect on November 2, 2026.

**Why:** This pricing change reflects an update from Meta to charge for all messages delivered within the customer service window. Here are the areas that remain unchanged:

- Inbound messages from end users are free and don't consume credits.
- Messages sent during the 72-hour free entry point window from Click-to-WhatsApp Ads are free.
- Marketing and Authentication template message pricing is unchanged.
- Messages delivered before November 2, 2026, aren't retroactively billed.

**How:** No action is required. The updated multiplier applies automatically to qualifying messages delivered on or after November 2, 2026. To review per-country message multipliers, see the updated Salesforce Message Credits, WhatsApp Rate Card. To monitor your credit consumption, check Digital Wallet.