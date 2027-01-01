---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eef7d8c0add32c829733326c39ced613ba908948d1aa0e8f4f29e7e66a7266c
title: Pass Custom Gateway Metadata in a Pay Now Payment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_payments_custom_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_payments_custom_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4e7b669df33428d9396e0096f426ee52e4a696e28c41f74f122c546f75b9d4
description: Merchants can now add their own metadata to a payment link and match transactions to their invoices, order numbers, or internal IDs. The Custom Metadata field on the Payment Link object passes details, such as an invoice ID, to your payment gateway. Merchants can then later reconcile these details against the accounting system.
products:
  - Cross Cloud
release: "264"
---
# Pass Custom Gateway Metadata in a Pay Now Payment Flow

Merchants can now add their own metadata to a payment link and match transactions to their invoices, order numbers, or internal IDs. The Custom Metadata field on the Payment Link object passes details, such as an invoice ID, to your payment gateway. Merchants can then later reconcile these details against the accounting system.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions with Salesforce Payments.

**How:** To include your custom metadata, in Flow Builder, customize the Generate Payment Link flow.

#### See Also

- [_Salesforce Help_: Generate a Pay Now Payment Link](https://help.salesforce.com/s/articleView?id=commerce.pay_now_generate_link.htm&language=en_US)