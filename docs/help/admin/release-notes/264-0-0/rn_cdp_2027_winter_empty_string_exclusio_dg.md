---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a75311e22940d4c03d61258ccd09177a6f8b584869600d1f0ccbe0717effe024
title: Get Cleaner Join Results with Automatic Empty String Exclusion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_empty_string_exclusio_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_empty_string_exclusio_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d97561202b383f6f5f6d3b5b97241a2af0c850d326b1fba4e5297958e4f52f9
description: You can now eliminate false matches in foreign key (FK-to-FK) or primary key (PK-to-FK) data graph joins caused by empty string values. Data 360 automatically excludes empty string join matches so that your data graphs return only meaningful results.
products:
  - Cross Cloud
release: "264"
---
# Get Cleaner Join Results with Automatic Empty String Exclusion

You can now eliminate false matches in foreign key (FK-to-FK) or primary key (PK-to-FK) data graph joins caused by empty string values. Data 360 automatically excludes empty string join matches so that your data graphs return only meaningful results.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in November 2026.

**Why:** Rows with an empty string in the join key field are still included in processed rows, so there's no impact on billing. In addition, record counts in data model objects (DMOs) remain unchanged unless the primary DMO's primary key is an empty string.