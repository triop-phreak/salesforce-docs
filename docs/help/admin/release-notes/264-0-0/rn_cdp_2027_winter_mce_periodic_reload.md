---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50ffcfcb2d7f056ba88339396dec8597594970f498b06b40f12595096c72e014
title: Keep Data Extension Data Streams in Sync with Scheduled Full Refreshes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_mce_periodic_reload.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_mce_periodic_reload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6ce841a7ae0ee526ef664dbc76b916ee6b0d34af8ad7c9f5472c71b2d6dca8c
description: Schedule a full refresh of your Marketing Cloud Engagement data extension data streams every 10, 25, or 50 days. A full refresh removes records that were deleted in Marketing Cloud Engagement, which delta extracts don’t remove. Scheduled full refreshes don’t consume Data 360 credits.
products:
  - Cross Cloud
release: "264"
---
# Keep Data Extension Data Streams in Sync with Scheduled Full Refreshes

Schedule a full refresh of your Marketing Cloud Engagement data extension data streams every 10, 25, or 50 days. A full refresh removes records that were deleted in Marketing Cloud Engagement, which delta extracts don’t remove. Scheduled full refreshes don’t consume Data 360 credits.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available on a rolling basis starting in December 2026.

**How:** For data streams that use the Delta Extract by Date extract mode, select a Full Refresh Interval in the schedule settings. The default is None, including for existing data streams. To change the interval, edit the data stream. The data stream’s details page shows the current interval.

#### See Also

- [_Salesforce Help_: Delta Extract](https://help.salesforce.com/s/articleView?id=data.c360_a_incremental_replace.htm&language=en_US)
- [_Salesforce Help_: Create a Data Stream from a Marketing Cloud Engagement Data Extension](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_data_extension.htm&language=en_US)