---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb7773b16ca3f466f61a0b487189899d69f62176a729c364267df68c3d9257f2
title: Considerations for Scheduling Process Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_limits_scheduled.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec266d99433eb1a141cfc904d9a947a87bfb3dfbf89c3ce82f76b001928a2295
description: Scheduled actions are supported only in record-change processes and event processes. The scheduled time depends on the type of schedule, whether the field changed, and whether the process was deactivated.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Scheduling Process Actions

Scheduled actions are supported only in record-change processes and event processes. The scheduled time depends on the type of schedule, whether the field changed, and whether the process was deactivated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_limits_scheduled__d3904e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_limits_scheduled__d3904e347"><a name="process_limits_scheduled__d3904e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

- **[Process Schedule Limitations](https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled_limitations.htm&release=264.0.0&type=5)**  
    Before you add a schedule to a process, understand the limits and what isn’t supported.
- **[How Does Salesforce Process Scheduled Actions?](https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled_processing.htm&release=264.0.0&type=5)**  
    Understand the expected behavior for processing scheduled actions based on which type of schedule they’re associated with, whether the field changed, and whether the process was deactivated.
- **[Transactions and Scheduled Actions](https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled_transactions.htm&release=264.0.0&type=5)**  
    Immediate actions in processes are executed in the same transaction as the operation that triggered the process, such as when a user creates or edits a record. Scheduled actions are included in a separate transaction.