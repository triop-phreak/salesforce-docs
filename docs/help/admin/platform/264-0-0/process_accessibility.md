---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6769bad5550086d5d0afefc6bcbe3cc4d4df2e12c334c4e9d8073dc79ffd859
title: Process Builder Accessibility Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_accessibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_accessibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc71a25f9720fc3fb186575001b4bb2cc868e11b53a4fa544395294cd1919faa
description: Process Builder is 508-compliant, with one exception. You can’t close window dialogs with your keyboard.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Process Builder Accessibility Considerations

Process Builder is 508-compliant, with one exception. You can’t close window dialogs with your keyboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_accessibility__d4176e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_accessibility__d4176e347"><a name="process_accessibility__d4176e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

Close UI Elements with the Esc key:

You can close window dialogs using the Esc key on your keyboard, but you can’t close side panels.

Reorder Criteria Nodes:

Follow these steps to reorder criteria nodes with your keyboard.

1. Select a criteria node by pressing the Space key.
2. Change the order of a criteria node by using the Up and Down arrow keys.
3. Save your changes by pressing the Space key.
4. Cancel by pressing the Esc key.