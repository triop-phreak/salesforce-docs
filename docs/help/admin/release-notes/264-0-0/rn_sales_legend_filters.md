---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fcbb6e8aa251657b07a79cd1e5bbfae07593ab451750a954203abe5b8f503f0
title: Keep Legend Filters Across Alignment Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_legend_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_legend_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f0af8be92a47448bb6f513f066a1ec8a4120c55edf70e98811d7fc43279085e
description: Your planners see the same legend filters the next time they open an alignment, including after a browser refresh. Territory Planning saves the filters for each planner, on every legend tab, for that alignment only. The setting stays off until you turn it on. If a filter refers to a field that is no longer an alignment attribute, Territory Planning removes that filter and warns the planner.
products:
  - Cross Cloud
release: "264"
---
# Keep Legend Filters Across Alignment Sessions

Your planners see the same legend filters the next time they open an alignment, including after a browser refresh. Territory Planning saves the filters for each planner, on every legend tab, for that alignment only. The setting stays off until you turn it on. If a filter refers to a field that is no longer an alignment attribute, Territory Planning removes that filter and warns the planner.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. A Sales Planning add-on license is required.

**When:** This change is available in sandbox orgs in late October 2026 and in production orgs in early November 2026.

**How:** On the Maps configuration page, under Territory Planning, open **Data Management** and turn on **Remember Legend Filters Across Sessions**. Your planners don't turn this on from an alignment.

**See Also:** [Turn On Persistent Legend Filters in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.turn_on_persistent_legend_filters_in_territory_planning.htm&type=5&language=en_US)