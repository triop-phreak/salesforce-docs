---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1cd341abe717062563c276dc04deceaca7e90713f40cb60e989128b5c81f282
title: Optimize Storage with Just-in-Time Member Currency Record Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_optimize_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_optimize_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb5bc7374754bcbff2b847208e926dfc3119e5254c9fc1d0c8744907635ce51b
description: Create member currency records only when members first engage with the program by earning or spending points. Instead of creating a record at enrollment, Loyalty Management creates it on the first credit transaction. If you turn on negative point balances and member currency records don’t exist, Loyalty Management creates a record on the first debit transaction. This approach reduces storage consumption and improves database performance without affecting member functionality.
products:
  - Cross Cloud
release: "264"
---
# Optimize Storage with Just-in-Time Member Currency Record Creation

Create member currency records only when members first engage with the program by earning or spending points. Instead of creating a record at enrollment, Loyalty Management creates it on the first credit transaction. If you turn on negative point balances and member currency records don’t exist, Loyalty Management creates a record on the first debit transaction. This approach reduces storage consumption and improves database performance without affecting member functionality.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**How:** In Setup, find and select **Loyalty Management Settings**. Turn on **On-Demand Member Currency Creation**.