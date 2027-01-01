---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aaf01abbd30c81b11e0d745dac76aaa37de2ba8203770cc9958a62967a38f79
title: New APIs in Agentforce Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_psc_new_changed_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_new_changed_apis.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006f9aa7c01991877346d967e81e4316995f3d89fe2007ab8454c76767f65c1a
description: Do more with the new API in Agentforce Public Sector, formerly Public Sector Solutions, objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New APIs in Agentforce Public Sector

Do more with the new API in Agentforce Public Sector, formerly Public Sector Solutions, objects.

Support for Regulatory Transaction Fee (RTF) Adjustments and Refunds

The Recompute API is used when fees are recomputed, disputed, or cancelled. The adjustments to the existing Regulatory Transaction Fees (RTFs) can be positive or negative. For fee corrections, it automatically creates a new RTF against the original RTF and a corresponding new invoice for the adjusted amount. The original RTF is always set as the parent of the new RTF record. There are two types of adjustments:

- Positive adjustments: Creates a new RTF and a new invoice for the additional fee.
- Negative adjustments: Creates a new negative RTF and a new invoice, automatically generates a credit memo against the original invoice, adjusts payments, and processes a refund.