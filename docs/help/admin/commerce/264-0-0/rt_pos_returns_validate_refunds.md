---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b36070ece243a708cdc610fc264896be947a4c250c6af425986b0d2835da13
title: Validating Refunded Amounts via Adyen Refund Webhooks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_validate_refunds.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_validate_refunds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fa825526d26d37e494bbaaa206c1f4accd6663913b5a7d88a1fb54358380cf1
description: Point of Sale implements a validation system to block multiple fraudulent refunds tied to a specific order number. This validation uses Adyen's refund webhooks to confirm the success of refunds. All refunds (referenced and unreferenced) are validated via these webhooks.
products:
  - Commerce
release: "264"
---
# Validating Refunded Amounts via Adyen Refund Webhooks

Point of Sale implements a validation system to block multiple fraudulent refunds tied to a specific order number. This validation uses Adyen's refund webhooks to confirm the success of refunds. All refunds (referenced and unreferenced) are validated via these webhooks.

This change only applies to merchants who have a configured Adyen payment gateway for app builds 10.4.1 or greater.

The webhooks are tracked, and if the total refund amount matches the order total, further returns are automatically blocked. This validation is designed to safeguard merchants, particularly from unreferenced refunds, by preventing further returns once the refund total equals the order amount.

1. In CMS, go to **Store Management** | **Store Settings** | **System**.
2. Expand **Rollout**.
3. Turn on **Enable Refunded Amount Validation - Adyen Only (refundedAmountValidation**.
4. Save your changes.