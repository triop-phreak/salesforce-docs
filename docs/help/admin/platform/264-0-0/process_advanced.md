---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2750a5df71923cfd6a345dbe6b4f05f57fcb71bdcfb55e56cb673c3626808092
title: Setting Advanced Options in the Process Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_advanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_advanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d755742a956b9b2ed253d55dd9197caf781cdb7a3eaa08a391710c379732db
description: The Process Builder lets you choose some advanced options for executing actions in your processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Setting Advanced Options in the Process Builder

The Process Builder lets you choose some advanced options for executing actions in your processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_advanced__d3835e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_advanced__d3835e347"><a name="process_advanced__d3835e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

- **[Process Builder Advanced Option Considerations](https://help.salesforce.com/s/articleView?id=platform.process_advanced_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when choosing advanced options.
- **[Reevaluate Records in the Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_advanced_reevaluate.htm&release=264.0.0&type=5)**  
    When you add objects to your process, you can choose to evaluate a record multiple times in a single save operation.
- **[Nest Processes in the Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_advanced_invocable.htm&release=264.0.0&type=5)**  
    Invocable processes let you modularize sections of your processes and add more logic to them. An invocable process is a process that starts when another process invokes it. The process starts when in the process’s properties controls whether a process is invocable.
- **[Avoid Unwanted Actions in Processes](https://help.salesforce.com/s/articleView?id=platform.process_advanced_previously_met.htm&release=264.0.0&type=5)**  
    When you add criteria to your process, you can choose to execute actions when specified criteria change.