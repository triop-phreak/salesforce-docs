---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4cda1d8bce6ded44102b141ee60c4d06f024873d6ed39fe9cf14fe7e44cfa09
title: Refund Validation Limitations in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_validate_refunds_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_validate_refunds_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd909aef9f2fc9320c48d25c4744677af18df425827c599125415927cf14c6b0
description: Review these limitations for validating refunded amounts via Adyen Refund Webhooks in Point of Sale.
products:
  - Commerce
release: "264"
---
# Refund Validation Limitations in POS

Review these limitations for validating refunded amounts via Adyen Refund Webhooks in Point of Sale.

When processing a return in the POS app, Point of Sale backend listens for Adyen's webhook event codes: `REFUND`, `REFUND_WITH_DATA`, and `REFUNDED_REVERSED`. A validation is triggered, blocking any further returns if the total refund amount matches or exceeds the original order total. This applies to both processed and unreferenced refunds. If this condition is met, the POS app displays an error.

- This solution relies on the merchant reference in the webhook, which uses the format Order#.<sequence> as the reference. If multiple distinct orders are used to bypass the system, this validation may not be effective.
- Issues may arise when different merchants (sub-brands within the Point of Sale ecosystem) share the same Adyen Payment Account but don’t have brand-specific sub-accounts configured in Adyen. In such cases, webhooks for payments related to one merchant might be received by other related merchants.
- Unreferenced refunds for No Receipt Returns and Offline Returns are not covered by this validation enhancement.