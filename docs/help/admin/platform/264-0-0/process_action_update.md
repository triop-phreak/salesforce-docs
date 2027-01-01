---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8336474bf1298527f8005bd445cdbaf2b589a4076a2cd6f8dfb0562399c5941
title: Update Records from a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828ee3e29d849dfd8f03f78a6b1599ebc754ab23e6041e41ffa988756911252b
description: Update one or more records that are related to the record that started the process by manually entering values or by using the values from related records.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Update Records from a Process

Update one or more records that are related to the record that started the process by manually entering values or by using the values from related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_action_update__d3994e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_action_update__d3994e347"><a name="process_action_update__d3994e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163696e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="process_action_update__d3994e977">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163696e84 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163696e84 ">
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

After you’ve created an action and selected “Update Records” for the action type, fill in the relevant fields to add the action to your process. The records’ Last Modified By field is set to the user who started the process by creating or editing a record.

1. Enter a name for this action. This text appears on the canvas and helps you differentiate this action from others in your process. The name truncates to fit on the canvas.
2. For Record Type, select the record or records that you must update, and then click **Choose**.
    
    You can update only the record that started the process or records that are related to it. For example, you can reference \[Case\].ContactId, but not \[Case\].Contact.AccountId.
    
    - To update the record that started the process, click the appropriate radio button. For example, if your process is based on a case record, click next to **Select the Case record that started your process**.
        
        ![Selecting the Record that Started the Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_update_records_this_record.png)
    - To update a record that’s related to the record that started the process, click the appropriate radio button and select one of the field names in the dropdown list.
        
        If you select a field that ends in “ID,” you’re selecting a single record. This field name corresponds to a lookup field on the original record. For details on lookup fields, see [Custom Field Types](https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&language=en_US).
        
        For example, if a case record started the process and you select Account Id, this action updates the account that’s associated with the case.
        
        ![Selecting a Record that's Related to the Record that Started the Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_update_records_lookup.png)
        
        If you select a plural item that doesn’t end in “ID,” you’re updating all the records of that object type that are related to the record that started the process. This plural item corresponds to child records of the original record, which can appear in a related list on the original record.
        
        For example, if you select CaseComments, this action updates all the case comments that are related to the case.
        
        ![Selecting a Related Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_update_records_related_list.png)
    - To update fields on a related record, click a field with ![Related record icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/traverse.png) next to it (ending in “ID”) to access that record’s fields.
        
        For example, let’s say that, for a process that evaluates a case record (1), you want to update all contacts that are related to the case’s parent account. Click **Account ID**![Related record icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/traverse.png) (2), then **Contacts** (3), and then **Choose**.
        
        ![Selecting a Field on a Related Record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_update_records_two_objects.png)
3. Optionally, specify conditions to filter the records you’re updating. For example, if your process updates the status of a parent case, specify conditions so that you don’t update the parent case if its status is set to On Hold.
    
    When you define conditions for updating records, you can’t:
    
    - Reference a Long Text Area field
    - Reference a Rich Text field
    - Reference a child record’s related fields.
        
        For example, you can reference \[Case\].ContactId, but not \[Case\].Contact.AccountId.
        
        When you define multiple filters, the filter logic usually defaults to `AND`. However, if multiple filters have the same field selected and use the equals operator, the filters are combined with `OR`. For example, your filters check whether a case’s Type equals Problem (1), Type equals Feature Request (2), and Escalated equals `true` (3). At run time, the filters are combined to `(1 OR 2) AND 3`.
        
        If you’re updating the record that started the process, Process Builder adds an implicit filter for you in the background: `[Object].Id equals myCurrentVariable.Id`. If you add filter criteria that set the record’s ID to a value using the equals operator, at runtime the `[Object].Id equals` filters are combined using `OR` filter logic. For example, you update the case that started the process and add this filter: `[Case].Id equals 500D00000044XgV`. At runtime, your filter is combined with the implicit filter (`[Case].Id equals myCurrentVariable.Id`) with `OR`.
    
    1. Select **Updated records meet all conditions**.
    2. Set the conditions that you want to use to filter the updated records.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:11.49425287356322%"> <col style="width:88.5057471264368%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Field</samp></td><td class="slds-cell-wrap" style="vertical-align:top;">Select the field whose value you want to evaluate.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Operator</samp></td><td class="slds-cell-wrap" style="vertical-align:top;">The available operators depend on the field’s data type.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Type</samp></td><td class="slds-cell-wrap" style="vertical-align:top;">The available value types depend on the field’ data type. See <a href="https://help.salesforce.com/s/articleView?id=platform.process_userinterface_values_types.htm&amp;release=264.0.0&amp;type=5" title="When setting a value for a given field—whether on the record that started the process or a related record— the available value types are filtered based on the field that you’ve selected.">Process Builder Value Types</a> for details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Value</samp></td><td class="slds-cell-wrap" style="vertical-align:top;">Identify the value that you want to evaluate the field for.</td></tr></tbody></table>
        
        For example, if your process updates account records, you can choose to update only accounts with an annual revenue (1) greater than (2) $1,000,000 (3).
        
        ![Conditions for Updating a Record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/process_builder/pb_record_update_conditions.png)
4. Specify the new field values. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:8.503401360544217%">
              <col style="width:91.49659863945578%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Field</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Select the field whose value you want to set. To filter the dropdown list, type the
                    name of the field.</p>
                  <p style="margin-bottom:0;">You can assign values to fields only on the record or records that
                    you identified in the <samp class="parmname">Object</samp> field. Use a separate Update Records
                    action to update fields on related records.</p>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Type</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">Select the type of value that you want to use. The available types depend on the
                  field that you’ve selected.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;"><samp class="parmname">Value</samp></td>
                <td class="slds-cell-wrap" style="vertical-align:top;">Set a value for the field. For example, if you select a Formula value type, click
                  <strong class="uicontrol">Build a formula...</strong> to create a formula value for the
                  field.
                </td>
              </tr>
            </tbody>
          </table>
5. Save the action.