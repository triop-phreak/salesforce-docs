---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe676190d3f75e9fd8e61ea511e350c7570404b1b811019beb383090b4ed603e
title: Improve Snapshot Data Recipe Performance with Optimized Upsert and Delete Actions (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sdp_integrate_optimized_upsert_delete_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_optimized_upsert_delete_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03d357360c791f06defe8f8e010d3a1ad0a8af07c3ff232e69350b48ba7accb0
description: Decrease processing time with quicker data recipe runs. Instead of processing all rows in the snapshot data, the optimized upsert and delete actions run incrementally on subsets of the snapshot data, resulting in faster runs. This feature is now generally available.
release: "260"
---
# Improve Snapshot Data Recipe Performance with Optimized Upsert and Delete Actions (Generally Available)

Decrease processing time with quicker data recipe runs. Instead of processing all rows in the snapshot data, the optimized upsert and delete actions run incrementally on subsets of the snapshot data, resulting in faster runs. This feature is now generally available.

**Where:** This change applies to Salesforce Data Pipelines in Lightning Experience and Salesforce Classic. Salesforce Data Pipelines is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** Re-create your recipes to take advantage of this optimization. The snapshot data must contain a primary key field. In the output node, select **Existing Dataset** and then select either the **Upsert** or the **Delete** operation to use the optimized features.