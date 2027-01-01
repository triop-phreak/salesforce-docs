---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56c3879e2eaabe590b517ca011a2b0d1b96ac2ea9b0bb3b493e7aa1aacd41c7a
title: Common Reasons Why Processes Fail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1c01bd8dbb949a0ddb27479ffa012ef6424b5647fdb63c864ccafcf8c86010
description: Here are some common design problems that cause processes to fail.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Common Reasons Why Processes Fail

Here are some common design problems that cause processes to fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_errors__d5957e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_errors__d5957e347"><a name="process_errors__d5957e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

- A user creates or edits a person account. An Account-based process evaluates the record. The process’s criteria node references an account field, for example, \[Account\].Name Equals Acme.
- The process references a field that hasn’t been set. For example, you reference \[Contact\].Account.Description in your process. If the Account lookup field isn’t set on the contact, the process fails because it doesn’t know which account to reference.
    
    The workarounds for this issue depend on where the reference exists in the process.
    
    - If you reference it in filter conditions, add another filter condition that checks whether the lookup field is set. You can do the same workaround if it’s referenced in a formula, for example, \[Contact\].AccountId Is null False.
    - Otherwise, consider making the fields required.

#### See Also

- [Troubleshoot Processes](https://help.salesforce.com/s/articleView?id=platform.process_troubleshoot.htm&release=264.0.0&type=5 "Use the error messages that appear in the Process Builder and the emails you receive when a process fails to help solve problems that arise when you’re working with processes. When all else fails, look at the Apex debug logs for your processes.")
- [Errors in the Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_troubleshoot_design.htm&release=264.0.0&type=5 "The API names for criteria nodes and actions are created in the background. When you create or update processes, you can see error messages that reference those names to help you identify specifically where the problem occurred.")
- [What Happens When a Process Fails?](https://help.salesforce.com/s/articleView?id=platform.process_troubleshoot_runtime.htm&release=264.0.0&type=5 "When a user does something that triggers a process, such as create a record, and the process fails, the user gets an error message. The error message includes the process name, error ID, and sometimes technical information that the user can give to you, the Salesforce admin. You can use the error ID to locate the detailed error email that is sent when the process failed.")