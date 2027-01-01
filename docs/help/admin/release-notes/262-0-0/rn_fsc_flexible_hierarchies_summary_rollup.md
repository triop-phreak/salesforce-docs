---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a59e4adb9efbda4fd5d4cd7007949564ff3ce10f6e171dabc5a8bdbae06b82c5
title: Show Summary Rollup Metrics in Flexible Hierarchies for Executive-Level Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fsc_flexible_hierarchies_summary_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_summary_rollup.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac4b698b68b032ffb92b5ac3691782435e2e2c1ecac053ae2d74c8f5e0239436
description: Help business leaders make faster, data-backed decisions during live business reviews by providing visibility into aggregate metrics directly on hierarchy nodes. Users can compare metric values across hierarchy nodes, from individual accounts to child rollups and total aggregates, to uncover performance trends and drive accountability across teams.
products:
  - Cross Cloud
release: "262"
---
# Show Summary Rollup Metrics in Flexible Hierarchies for Executive-Level Insights

Help business leaders make faster, data-backed decisions during live business reviews by providing visibility into aggregate metrics directly on hierarchy nodes. Users can compare metric values across hierarchy nodes, from individual accounts to child rollups and total aggregates, to uncover performance trends and drive accountability across teams.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Agentforce Financial Services (formerly Financial Services Cloud).

**How:** Turn on the org preference for summary rollup, and configure the measure type in the corresponding hierarchy type. Create and run the Data Processing Engine definition to roll up the metric value and populate the flexible hierarchy node summary records. To view the values from the App Launcher, find and select **Flexible Hierarchies**, open your hierarchy, and click a node.

#### See Also

- [_Salesforce Help:_ Setup and Configuration of Summary Rollups in Flexible Hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_setup_summary_rollups.htm&language=en_US)