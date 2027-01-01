---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5b9dbab448fd2025a1b9c7a57c909d3dc4e5c32f48ab8b4d77beef228389692
title: Improve Checkout Flow with Reliable Card on File Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_card_on_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_card_on_file.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb51b3fdd82f071975f5ca310a3f4a351b415a669197c1fc493bc1c541884aee
description: Keep your checkout lines moving by giving store associates instant access to customers' stored payment methods, including during multitender sales. When an associate selects a customer profile with a saved credit card, the POS retrieves the card information via tokens from the profile to facilitate secure transactions through your Adyen terminal. This updated framework mitigates previous scenarios that disabled card on file transactions. Guest checkout still requires a physical card. During the point of sale flow, confirm the shopper’s identity before payment.
products:
  - Cross Cloud
release: "262"
---
# Improve Checkout Flow with Reliable Card on File Payments

Keep your checkout lines moving by giving store associates instant access to customers' stored payment methods, including during multitender sales. When an associate selects a customer profile with a saved credit card, the POS retrieves the card information via tokens from the profile to facilitate secure transactions through your Adyen terminal. This updated framework mitigates previous scenarios that disabled card on file transactions. Guest checkout still requires a physical card. During the point of sale flow, confirm the shopper’s identity before payment.

**Where:** This change applies to Point of Sale.

**How:** Set up the POS Clienteling SPI and include payment tokens in the request payloads for all endpoints. At the point of sale, select the Card tender type and search for an existing customer. Select **Saved Card on File** as the card method and then select a card.

![Saved card on file at point of sale.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_comm_pos_card_on_file.png)

#### See Also

- [_Salesforce Developer:_ Point of Sale API Release Notes (can be out of date or unavailable during preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/references/about-retail-cloud-api/about.html)
- [_Salesforce Developer:_ Clienteling SPI (can be out of date or unavailable during preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/references/clienteling-spi?meta=Summary)
- [_Salesforce Help:_ Set Up Card on File (CoF) in Point of Sale (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_cof.htm&language=en_US)