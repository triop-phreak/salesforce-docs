---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2802a734ebbcda1fcc6ccc1807c5c47b1ac0b77f9f385e2c178162fb9e21e1a4
title: Prevent Duplicate Matches in Data Graph Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_dg_refresh_empty_string_join_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_dg_refresh_empty_string_join_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 388e18f64f5fafdb738a2550580bd008e991fdedb7e5b541dee6aa84b90d16f2
description: Data graph refresh now treats an exact empty string on a text join key like a null value, so empty keys don't match each other. It removes duplicate matches caused by rows where upstream processes stored missing values as empty strings. Your data graphs complete refresh more reliably, and related rows stay accurate.
products:
  - Cross Cloud
release: "264"
---
# Prevent Duplicate Matches in Data Graph Refresh

Data graph refresh now treats an exact empty string on a text join key like a null value, so empty keys don't match each other. It removes duplicate matches caused by rows where upstream processes stored missing values as empty strings. Your data graphs complete refresh more reliably, and related rows stay accurate.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in October 2026.

**Why:** Previously, an exact empty string on a text join key matched another empty string, while nulls didn't match. Upstream processes sometimes persist missing values as empty strings on fields that later become join keys. Those blanks matched each other, related objects matched far more rows than they should have, jobs became unbalanced, and refreshes could sit in processing for hours without completing. With this change, empty keys never match, so rows are no longer duplicated, and refresh completes efficiently.

**How:** There's nothing to enable in the data graph builder and no permission to assign. The change applies from the backend to all data graph refresh jobs.

#### See Also

- [_Salesforce Help_: Manage Data Returned in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_limit_child_records_data_graph.htm&language=en_US)