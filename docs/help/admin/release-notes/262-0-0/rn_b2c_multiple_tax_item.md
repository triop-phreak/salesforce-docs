---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7e43b3ada7184b8a6576c7b5e4f4e3ef982c233026bc95572bfe6a181b5d566
title: Manage Multiple Tax Items on a Basket Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_multiple_tax_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_multiple_tax_item.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8be95513dff77b4024c0d171eba8190136df84cf20ad6ac7459a1c69f5645171
description: Track up to 10 individual tax items on a basket line item, in addition to the standard aggregated tax value. Each tax item includes an ID, value, and rate, and depending on your requirements, can capture the taxes that apply to where you do business, such as federal, state, or district. Tax items automatically sum into the existing aggregated tax fields without adding fields at the order-totals level, so you manage either the aggregated tax field or the individual tax items, not both.
products:
  - Cross Cloud
release: "262"
---
# Manage Multiple Tax Items on a Basket Line Item

Track up to 10 individual tax items on a basket line item, in addition to the standard aggregated tax value. Each tax item includes an ID, value, and rate, and depending on your requirements, can capture the taxes that apply to where you do business, such as federal, state, or district. Tax items automatically sum into the existing aggregated tax fields without adding fields at the order-totals level, so you manage either the aggregated tax field or the individual tax items, not both.

**Where:** This change applies to B2C Commerce.

**Why:** When your system is integrated with Salesforce Order Management, tax items are copied over automatically. Integrating with a tax provider is also easier because you can manage multiple tax items directly instead of building custom workarounds. Tax items also support custom attributes to tailor each item to fit your business needs.

**How:** Use Script API to set tax items on basket line items. Tax items apply only to basket line items. You can't set them at the order level.