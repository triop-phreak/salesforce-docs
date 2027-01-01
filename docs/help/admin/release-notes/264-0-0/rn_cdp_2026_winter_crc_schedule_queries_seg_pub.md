---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44f5c823dbd98b366fd538afac5c57a7f91ab957202ea5b6572c22b05385c7ee
title: Schedule Clean Room Queries to Run on Segment Publish
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_crc_schedule_queries_seg_pub.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_crc_schedule_queries_seg_pub.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53ccee858ac69ccafb687df5be4283139e70003b5c6cf5fc96e5d4073b32adf2
description: Schedule a query to run automatically each time its consumer segment publishes, so your clean room insights stay current. Scheduled queries are available only for Salesforce-provided collaboration templates.
products:
  - Cross Cloud
release: "264"
---
# Schedule Clean Room Queries to Run on Segment Publish

Schedule a query to run automatically each time its consumer segment publishes, so your clean room insights stay current. Scheduled queries are available only for Salesforce-provided collaboration templates.

**Where:** This change applies to Lightning Experience in Data 360 in Enterprise Edition. This feature isn't available in Government Cloud.

**When:** This feature is available starting in September 2026.

**Why:** Recurring analyses, such as a weekly audience overlap, depend on fresh data. Running each query manually takes time and can result in outdated insights. When you schedule a query on segment publish, it runs on the segment's publish cadence. You can still run the query on demand, and a manual run doesn't change its schedule.

**How:** On the Set Up Query page for the collaboration, select **Schedule based on segment publish** for Run Options, then choose the consumer segment and enter a schedule name.

#### See Also

- [_Salesforce Help_: Queries in Clean Rooms](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_queries_in_clean_rooms.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Scheduled Queries](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_manage_scheduled_queries.htm&type=5&language=en_US)