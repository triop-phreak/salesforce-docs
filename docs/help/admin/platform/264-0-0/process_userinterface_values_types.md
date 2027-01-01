---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f63a2bc19c24a06e864addddab27a3d498d7eab174c4b535f6cdaab43ea0dfa
title: Process Builder Value Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_userinterface_values_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_userinterface_values_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5edecb6a027e2aa41604e65046e6b8054b10503cf9b53e377b7cdf7efd4524f
description: When setting a value for a given field—whether on the record that started the process or a related record— the available value types are filtered based on the field that you’ve selected.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Process Builder Value Types

When setting a value for a given field—whether on the record that started the process or a related record— the available value types are filtered based on the field that you’ve selected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_userinterface_values_types__d4267e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_userinterface_values_types__d4267e347"><a name="process_userinterface_values_types__d4267e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

The available value types are:

- Currency—Manually enter a currency value.
- Boolean—Choose a true/false boolean value.
- Date/Time or Date—Manually enter a date/time or date value.
- Formula—Create a formula expression.
- Global Constant—Choose a global constant to set a value to null or an empty string—for example, choose $GlobalConstant.Null.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note These global constant values aren’t supported with the `is null` operator.
    
    - `$GlobalConstant.Null`
    - `$GlobalConstant.EmptyString`
- ID—Manually enter a Salesforce ID value, for example, 00300000003T2PGAA0.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note If your process is based on a user ID (for example, when an \[Event\].OwnerId equals a specific ID value) make sure that the ID value is an 18-character ID and not a 15-character ID. You can convert a 15-character ID to 18 characters at [www.adminbooster.com/tool/15to18](http://www.adminbooster.com/tool/15to18).
- Multi-Picklist—Choose one or more multi-select picklist values.
- Number—Manually enter a number value.
- Picklist—Choose a picklist value.
- Queue—Search for a specific queue in your org.
- Reference—Choose a field on the record or on a related record.
- String—Manually enter a string value.
- User—Search for a specific user in your org.