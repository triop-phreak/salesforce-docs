---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8cf1a098e0820b48507067d0b89abf1289470d732596b1f6ca93d5626575503
title: Troubleshoot Identity Resolution Jobs Faster with Per-Job Processing History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_ir_processing_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_ir_processing_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8feeb18ec4b2c7b5d5c14f19b0e601a08abd935e812dcc8aa80d4f496fa64870
description: In Data 360, view granular processing history for each identity resolution job run instead of a single daily summary. Review run triggers, processing duration, and error or warning statuses to resolve job failures quickly. Previously, Processing History showed one summary row per day.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Identity Resolution Jobs Faster with Per-Job Processing History

In Data 360, view granular processing history for each identity resolution job run instead of a single daily summary. Review run triggers, processing duration, and error or warning statuses to resolve job failures quickly. Previously, Processing History showed one summary row per day.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in December 2026.

**How:** On an identity resolution ruleset's Processing History tab, expand a date and hour to view individual job runs. Hover over a status icon to review data quality warnings or error details, and copy the job ID to share with Salesforce Support.

#### See Also

- [_Salesforce Help_: Identity Resolution Ruleset Processing Results](https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_summary.htm&language=en_US)