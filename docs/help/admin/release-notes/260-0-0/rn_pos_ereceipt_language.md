---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37fc2203e9dbb120383b0aeb3255164d7a21cc763267c2392c9be928b4536725
title: Offer Consistent Language Across Receipt Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_ereceipt_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_ereceipt_language.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 468df47b5e78c63529d4cadc3f1eaedbf4759a2a8758b4d24aa7a41666259ad9
description: Make sure that your customers receive email receipts in the same language that’s on their printed receipts. The Point of Sale app, formerly Retail Cloud Modern POS, now passes the language code selected at checkout by using the e-receipt webhook. Previously, e-receipts defaulted to English regardless of the selection made at the point of sale, causing inconsistencies for non-English speakers.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Offer Consistent Language Across Receipt Types

Make sure that your customers receive email receipts in the same language that’s on their printed receipts. The Point of Sale app, formerly Retail Cloud Modern POS, now passes the language code selected at checkout by using the e-receipt webhook. Previously, e-receipts defaulted to English regardless of the selection made at the point of sale, causing inconsistencies for non-English speakers.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Custom Connectors** and make sure that you have a webhook configured for customer e-receipts.

![Custom connectors page in CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/262_rn_ereceipt_language.png)

#### See Also

- [_Salesforce Developer_: Retail Cloud API, SPI, and Webhook Overview (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html)