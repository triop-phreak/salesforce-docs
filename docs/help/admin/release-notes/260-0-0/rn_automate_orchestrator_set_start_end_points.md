---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7633ddee857e6e6cbf42f93fbf7e7171c87e9c4e8205554ef371b331c5eabbcc
title: Debug Specific Segments of Flow Orchestrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_orchestrator_set_start_end_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_set_start_end_points.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b567c03ede47960abb5dc84246a01b3165ca3f63a5a1a73f842ecf19043778
description: Accelerate testing by debugging only a targeted stage or segment of your orchestration. Define a start point to skip earlier elements, an end point to stop at a specific stage, or both to target a segment. When you set a start point, use the Configure Test Input tab to set input values for steps that rely on outputs from skipped stages or steps. To debug a single stage, set it as both the start point and the end point.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Debug Specific Segments of Flow Orchestrations

Accelerate testing by debugging only a targeted stage or segment of your orchestration. Define a start point to skip earlier elements, an end point to stop at a specific stage, or both to target a segment. When you set a start point, use the Configure Test Input tab to set input values for steps that rely on outputs from skipped stages or steps. To debug a single stage, set it as both the start point and the end point.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To debug an orchestration, you must have the Manage Flow user permission.

#### See Also

- [_Salesforce Help_: Debug an Orchestration and Keep Data Changes](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_default_mode.htm&type=5&language=en_US)
- [_Salesforce Help_: Debug an Orchestration Without Changing Your Data](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_rollback_mode.htm&type=5&language=en_US)