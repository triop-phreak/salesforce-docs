---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0c7feeef6597d57a576250dd33ad3d01b1a3a305e23b4a4fdf9358fbf548fdf
title: Remove Promotions from Large Quotes Without Timing Out
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_remove_promotions_from_large_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_remove_promotions_from_large_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c806902acce5578a4121653420051fe7219434f9d014e0dff2e5924123b3c286
description: Keep large enterprise quote sessions responsive when you remove a promotion from a bundle in Enterprise Sales Management. Removal targets only the line items tied to the promotion instead of evaluating every line item in the quote. When a removal affects a large number of line items, the deletion moves to the background automatically and shows an in-progress status and confirmation instead of an unresponsive screen.
products:
  - Cross Cloud
release: "264"
---
# Remove Promotions from Large Quotes Without Timing Out

Keep large enterprise quote sessions responsive when you remove a promotion from a bundle in Enterprise Sales Management. Removal targets only the line items tied to the promotion instead of evaluating every line item in the quote. When a removal affects a large number of line items, the deletion moves to the background automatically and shows an in-progress status and confirmation instead of an unresponsive screen.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management, where Standard Cart APIs are enabled.