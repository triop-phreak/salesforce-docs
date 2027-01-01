---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892cfbd24a6cfeec65f06fdd51be133c94c20a658cdde66815c57b7f87fc760c
title: Schedule Secondary Index Refreshes and Lower Refresh Costs with Incremental Rebuilds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_secondary_index_incremental_refresh_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_secondary_index_incremental_refresh_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd2526251c06d4d31f556409118fca5c9ef13d536290a4dcdec09f110a12bab
description: Choose how often each secondary index refreshes, and let Data 360 rebuild only the portion of an index that changed instead of rebuilding the entire index. Previously, every secondary index was fully rebuilt on a fixed daily schedule. Now incremental rebuilds refresh only changed data, reducing refresh cost and data freshness lag. The scheduler lets you set the refresh frequency that best balances freshness against cost.
products:
  - Cross Cloud
release: "264"
---
# Schedule Secondary Index Refreshes and Lower Refresh Costs with Incremental Rebuilds

Choose how often each secondary index refreshes, and let Data 360 rebuild only the portion of an index that changed instead of rebuilding the entire index. Previously, every secondary index was fully rebuilt on a fixed daily schedule. Now incremental rebuilds refresh only changed data, reducing refresh cost and data freshness lag. The scheduler lets you set the refresh frequency that best balances freshness against cost.

**Where:** This change applies to Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting in October 2026.

**Why:** Incremental rebuilds are best suited to engagement data lake objects (DLOs) and objects that change at most every 24 hours. Because refreshing an index consumes credits, refreshing more frequently increases consumption. Choose a refresh frequency that keeps your index fresh enough for your queries without refreshing more often than your data changes.

**How:** Incremental rebuilds apply automatically to your existing secondary indexes at their current schedule. To view or change the refresh frequency for an index, in Data 360 navigate to the Secondary Indexes app.