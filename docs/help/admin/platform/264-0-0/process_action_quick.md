---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20ee072e4a019253e4c75d3b61b3afc89937836edc0f512309931cc62825eac2
title: Use a Quick Action from a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_quick.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_quick.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2aee453e725faf5804a01ebeada13837a098a759e2738bdd60264fd81e6b623
description: Create a record, update a record, or log a call by using a quick action that you or another admin created for your organization.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Use a Quick Action from a Process

Create a record, update a record, or log a call by using a quick action that you or another admin created for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_action_quick__d4837e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_action_quick__d4837e347"><a name="process_action_quick__d4837e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d245094e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="process_action_quick__d4837e977">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d245094e84 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d245094e84 ">
              <p>Manage Flow</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

Quick actions can be object-specific or global actions. Only Create, Update, and Log a Call actions are supported. To use a quick action from a process, the action must exist in your organization.

If your organization is using quick actions to help your users more easily create and update records, you can also use those actions in your process. When you use these quick actions in a process, you can only set values for fields that are part of the action's layout. If you don’t already have one of these actions created, see [Create Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_global_actions.htm&language=en_US) or [Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&language=en_US) for details.

After you’ve created an action and selected “Quick Actions” for the type, fill in the relevant fields to add the action to your process. The new or updated record appears as if the user who started the process—by creating or editing a record—created or updated it.

1. Enter a name for this action. This text appears on the canvas and helps you differentiate this action from others in your process. The name truncates to fit on the canvas.
2. Filter to specify the kind of action you want to use.
    
     
    | Filter Search By | Lets You Search Through |
    | --- | --- |
    | Global actions | All global actions in your organization. You then filter even further by selecting the Type of actions that you must search through. |
    | Object | All object-specific actions in your organization that are associated with a certain Object Name. Objects can’t filter global actions. |
    | Type | All object-specific and global actions in your organization based on the type, such as Create a Record or Log a Call. |
    
    - If you selected Global actions or Type, for Type select the specific type of quick action that you want to use.
    - If you selected Object, for Object search for and select the object that you want to filter by.
3. For Action, search for and select the action that you want to use.
4. Set field values for the action.
    
    Rows that appear automatically represent the action’s required fields. To set values for the action’s optional fields, add rows.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.450867052023122%">
              <col style="width:85.54913294797689%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Field</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Select the field whose value you want to set. To filter the dropdown list,
                    type the name of the field.</p>
                  <p style="margin-bottom:0;">You can set values for fields that are included in
                    the action’s layout only.</p>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Type</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">Select the type of value that you want to use. The available types depend
                  on the field that you’ve selected.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Value</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">Set a value for the field. by using the text entry field to manually enter
                  a value or the field picker to use a field value from a related record. See
                  <a href="https://help.salesforce.com/s/articleView?id=platform.process_userinterface_values.htm&amp;release=264.0.0&amp;type=5" title="Throughout the Process Builder, you must set values, for example, to set conditions in a criteria node, to set the fields on a new case in a Create a Record action, or to specify an Apex method to reference.">Setting Values in the Process Builder</a> for details.
                </td>
              </tr>
            </tbody>
          </table>
5. Save the action.