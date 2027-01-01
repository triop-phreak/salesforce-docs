---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21574d7bdc8d0bd51de1af9979e729250158427caa67cca9049a27720a985fcc
title: Apply Mass Discounts on Large Enterprise Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_apply_mass_discounts_on_large_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_apply_mass_discounts_on_large_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab287db9724256b2cc07f4315dc8a5e28b6b45cfcc66baf0ff40792163497a90
description: Process mass discounts on enterprise quotes containing up to 50,000 total line items and over 4,000 root items without system failures. Background processing now handles these large quotes in smaller batches, so you no longer hit the previous limit of about 3,600 root items. Previously, mass discounts failed on quotes with about 4,000 or more root line items when too many root item IDs were processed at once.
products:
  - Cross Cloud
release: "264"
---
# Apply Mass Discounts on Large Enterprise Quotes

Process mass discounts on enterprise quotes containing up to 50,000 total line items and over 4,000 root items without system failures. Background processing now handles these large quotes in smaller batches, so you no longer hit the previous limit of about 3,600 root items. Previously, mass discounts failed on quotes with about 4,000 or more root line items when too many root item IDs were processed at once.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.