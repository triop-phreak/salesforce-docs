---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bab80019bd4aaf263ece662568a51006d79beedd51eaad11310351069c2d29e7
title: Process Large Quotes at Scale with Enhanced Enterprise Sales Management Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_process_large_quotes_at_scale.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_process_large_quotes_at_scale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d4ecf6b47e21e67a6fd404c6cb77f7199bb6512b8a440b36fd494adf7f8ab84
description: Process large-scale quotes with hundreds of bundles and thousands of line items without hitting resource limits or session timeouts. Background cloning duplicates high-volume item sets without exceeding capacity constraints, and trimmed cart retrieval reduces payload sizes to eliminate resource limit errors and stay within platform limits.
products:
  - Cross Cloud
release: "264"
---
# Process Large Quotes at Scale with Enhanced Enterprise Sales Management Capabilities

Process large-scale quotes with hundreds of bundles and thousands of line items without hitting resource limits or session timeouts. Background cloning duplicates high-volume item sets without exceeding capacity constraints, and trimmed cart retrieval reduces payload sizes to eliminate resource limit errors and stay within platform limits.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Use the `noResponseNeeded: true` flag in the `cloneItems` API and enable trim response options in the `getCartItems` API. In `b2bSampleAppCard`, update the `getCartItems` parameters for `b2bOfferConfig`, `b2bQuoteSummaryConfig`, and `b2bOrderSummaryConfig`.