---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b95296cb28fa9c5fe7512cc2881850566fc8ea10f9d17dfe7fec31984a6743dc
title: Complete Orchestration Work Items in Flow Builder While Debugging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_orchestrator_complete_work_item_in_flow_builder_while_debugging.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_complete_work_item_in_flow_builder_while_debugging.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44572ba92f468bb605fa254920abb36b5ca2080fc5ac0fdaaa9701f5e861fba6
description: Complete orchestration work items while debugging an orchestration without leaving Flow Builder. Open the orchestration work item directly on the canvas from an interactive step’s card. After you complete the work item, the orchestration run resumes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Complete Orchestration Work Items in Flow Builder While Debugging

Complete orchestration work items while debugging an orchestration without leaving Flow Builder. Open the orchestration work item directly on the canvas from an interactive step’s card. After you complete the work item, the orchestration run resumes.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To debug an orchestration, you must have the Manage Flow user permission.

**How:** Open an orchestration and click **Debug** on the button bar. From the Debug pane’s Setup tab, enter your input values, and if it isn’t already, deselect **Run automation in rollback mode**. Then click **Run**.

On the Details tab of the Debug pane, click **Continue in Work Guide** on the interactive step card. The work item opens in the Work Guide tab on the canvas in Flow Builder.

#### See Also

- [_Salesforce Help_: Debug an Orchestration and Keep Data Changes](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_default_mode.htm&type=5&language=en_US)
- [_Salesforce Help_: Debug an Orchestration Without Changing Your Data](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_rollback_mode.htm&type=5&language=en_US)