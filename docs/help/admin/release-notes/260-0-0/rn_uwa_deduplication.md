---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32c8c9a0eac7bccc3dce3479a4b732c40796c7f3d3cd6e633fc9fea3e6a57d6d
title: Review De-Duplication Activity for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_uwa_deduplication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_uwa_deduplication.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa7245107d92f663e0a137f7982c64f10bcfb68a24dd8a2d75b173cf2e6c5352
description: New logic ensures that you contact the most recently added individual in a Unified WhatsApp channel, and new error codes explain why other duplicate individuals weren’t contacted. Previously, there wasn’t logic to choose an Individual, and there weren’t error codes to explain why we made the choice.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Review De-Duplication Activity for Unified WhatsApp

New logic ensures that you contact the most recently added individual in a Unified WhatsApp channel, and new error codes explain why other duplicate individuals weren’t contacted. Previously, there wasn’t logic to choose an Individual, and there weren’t error codes to explain why we made the choice.

**Where:** This change applies to Unified WhatsApp in Enterprise and Unlimited editions for Marketing Cloud Engagement Growth and Advanced Editions.

**Why:** If a Unified Individual has multiple associated individuals, each with the same phone number, we only contact one Individual. We chose the latest Individual that was created with that phone number.

We introduced three new error codes to help explain why an individual wasn’t contacted.

- SF-3025 - The message wasn't sent because the recipient's phone number wasn't a valid E.164 number. Correct the phone number and try again.
- SF-3045 - The message wasn't sent because the recipient's phone number is associated with a different individual ID.
- SF-3035 - The message wasn't sent because a contact record wasn't found.

**How:** To view the Individuals associated with a Unified Individual, and to see error messages explaining which Individuals were or weren’t contacted, create a Data Cloud Data Explorer view. For a Data Lake Object view, add the Error Code and Not Sent Reason columns. For a Data Model Object view, add the Messaging Error Code and Error Message columns.

#### See Also

- [_Salesforce Help:_ WhatsApp Engagement Data in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_engagement.htm&language=en_US)