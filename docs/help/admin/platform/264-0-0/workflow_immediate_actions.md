---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e197f10b11316bba6554f951ace964c3f96fbadb2daf432cd5c9474f3ea74a70
title: Add an Immediate Action to Your Workflow Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workflow_immediate_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workflow_immediate_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da72ffdbf325ae9af68f85a6b237aa87e373bd57b260d651e956cd0fd0ff3027
description: Immediate actions, like their name suggests, are executed as soon as the workflow rule finishes evaluating the record.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add an Immediate Action to Your Workflow Rule

Immediate actions, like their name suggests, are executed as soon as the workflow rule finishes evaluating the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176132e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176132e78 ">To create or change workflow rules and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176132e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Workflow Rules have ended as of December 31, 2025. This means that support won't be provided for any workflow rules and bugs in the Workflow Rules product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing workflow rules continue to run, and you can activate, deactivate, and edit them; however we recommend using Flow Builder. To migrate existing workflow rules, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

For details on each action type, see [Automated Actions](https://help.salesforce.com/s/articleView?id=platform.customize_automatedactions.htm&release=264.0.0&type=5 "An automated action is a reusable component that performs some sort of action behind the scenes—like updating a field or sending an email. After you create an automated action, add it to a process, milestone, or other automated process.").

1. Open a workflow rule.
2. In the Immediate Workflow Actions section, click **Add Workflow Action**.
3. Select one of the options to create an action or select an existing one.

#### See Also

- [Add Automated Actions to Your Workflow Rule](https://help.salesforce.com/s/articleView?id=platform.creating_workflow_rules_configure_actions.htm&release=264.0.0&type=5 "After you’ve set the criteria for your workflow rule, identify what to do when that criteria are met.")