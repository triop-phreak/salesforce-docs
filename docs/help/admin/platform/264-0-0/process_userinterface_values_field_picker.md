---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e49b0a96041c0cae7f6a194bbbbb1f782dc233d6c3b03304b869838226cab0c1
title: Field Picker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_userinterface_values_field_picker.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_userinterface_values_field_picker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3a915ae06cbeeafcfdfe71e3cdde8088624b8977959a9a86443a4565c2f5d2e
description: Use the field picker to reference fields on the record that started the process or fields on related records.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Field Picker

Use the field picker to reference fields on the record that started the process or fields on related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_userinterface_values_field_picker__d2914e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_userinterface_values_field_picker__d2914e347"><a name="process_userinterface_values_field_picker__d2914e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

To use fields on a related record, click a field with ![Field Traverser](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/traverse.png) next to the value. For example, use the Account ID field value on the case’s contact account.

![Account ID Field on a Case's Contact's Account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_case_contact_account_id.png)

The field picker displays only the fields that are compatible with the selected parameter.

If you see a field multiple times, it means that the field can relate to multiple objects. For example, if you created a queue for cases, a case’s owner can be either a user or a queue. Owner ID is a polymorphic field—a field that relates to more than one object.

![Screenshot of the options for Case fields that match "Owner"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_fieldpicker_poly.png)

To access a field on the case’s owner, choose the appropriate relationship. If you select **Owner ID (User)** and the owner of the record is a queue, the process fails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Queue labels aren't supported in process criteria. For example, you can't use `[Lead].Owner:Queue.Name` in process criteria. Instead, use `[Lead].Owner:Queue.DeveloperName` to reference the queue's API name.