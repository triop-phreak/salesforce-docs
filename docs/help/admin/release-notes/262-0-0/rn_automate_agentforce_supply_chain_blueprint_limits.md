---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e612ff2d7cf1f62f916645f65c9b87c27bad04d678e12f1e978dbe5f6ada191
title: Keep Blueprints Running Smoothly with Blueprint Limits in Agentforce Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_agentforce_supply_chain_blueprint_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_agentforce_supply_chain_blueprint_limits.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46311f0f0e51a4b34581f7a714cbcd3e120a6d41565e819a2026640184f5ae3c
description: Blueprints now have enforced limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints. When a blueprint exceeds its limits, a warning banner shows the relevant limits, on which items, and by how much. Until you resolve the issue, you can't publish the blueprint or create workflows from the blueprint.
products:
  - Cross Cloud
release: "262"
---
# Keep Blueprints Running Smoothly with Blueprint Limits in Agentforce Operations

Blueprints now have enforced limits on the number of tasks, fields, and form items they can contain. These limits help you avoid the performance issues that come with oversized blueprints. When a blueprint exceeds its limits, a warning banner shows the relevant limits, on which items, and by how much. Until you resolve the issue, you can't publish the blueprint or create workflows from the blueprint.

**Where:** This feature applies to an Agentforce Operations workspace that's external to Salesforce for an additional cost. To purchase an Agentforce Operations license, contact your Salesforce account executive.

**Why:** Blueprints that are too large can slow down performance and can sometimes break. The current limits per blueprint are:

- 150 tasks
- 50 automated tasks
- 1,000 fields
- 500 items per form (including the intake form).

**How:** When Agentforce Operations flags a blueprint for exceeding limits, split it across linked blueprints. With linked blueprints, you can nest one blueprint with distinct subprocesses inside another, creating parent-child relationships for complex, multi-stage workflows. Each child blueprint has its own separate limits that don't count toward the parent's totals.

#### See Also

- [_Salesforce Help_: Blueprint Limits in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprint_limits.htm&type=5&language=en_US)
- [_Salesforce Help_: Publish a Blueprint in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&type=5&language=en_US)
- [_Salesforce Help_: Create and Start a Workflow from a Blueprint in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_workflow_from_blueprint.htm&type=5&language=en_US)
- [_Salesforce Help_: Build Complex Processes with Linked Blueprints in Agentforce Operations](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked.htm&type=5&language=en_US)