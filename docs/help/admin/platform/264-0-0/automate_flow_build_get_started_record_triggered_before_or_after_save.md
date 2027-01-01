---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d032da3425e21bf2f45bb80c269e18ff2e84ec6fd2eafb4b1a9bf8a76b5bfb
title: Decide Between Before-Save and After-Save Record-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_record_triggered_before_or_after_save.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_before_or_after_save.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d37aac82698f23784a0bfe37305535fa0064ed442440eb23cae5871c17855c
description: Record-triggered flows run when someone creates, updates, or deletes a record in Salesforce. Before-save flows run before Salesforce saves the record. After-save flows run after Salesforce saves the record. Use this guide to pick the right type for your automation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Decide Between Before-Save and After-Save Record-Triggered Flows

Record-triggered flows run when someone creates, updates, or deletes a record in Salesforce. Before-save flows run before Salesforce saves the record. After-save flows run after Salesforce saves the record. Use this guide to pick the right type for your automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d232594e57">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="" id="automate_flow_build_get_started_record_triggered_before_or_after_save__d4680e752">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232594e57 ">To open, edit, create, activate, or
            deactivate a flow using all flow types, elements, and features available in Flow
            Builder, including AI:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232594e57 ">Manage Flow</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## When to Use a Before-Save Flow

Use a before-save flow when you want to update or validate the record that triggered the flow before it's saved to the database. A before-save flow can only update and validate records.

## When to Use an After-Save Flow

Use an after-save flow to do anything beyond what a before-save flow can do. After-save flows can update or validate the triggering record after it's saved to the database. In addition, after-save flows use the triggering record's ID to update or create related and unrelated records, send emails, and perform many other actions.

## Comparison: Before-Save Versus After-Save

  
| Consideration | Before-Save | After-Save |
| --- | --- | --- |
| When it runs | Before Salesforce saves the record to the database. | After Salesforce saves the record and gives the record an ID. |
| Triggering record ID availability | Not available. | Available. Use it to create related records, add to formulas, or to pass to external systems. |
| Updating the triggering record | Yes. Best choice if that's all you're doing. | Yes, but updating the triggering record requires an extra save operation on the backend. |
| Validating data and prevent saving | Yes. Show error messages and block the save before bad data is committed. | No. The record saves when the flow runs. |
| Creating or updating related records | No. Only update triggering record. | Yes. Create and update any record. |
| Sending email or calling external systems | No. Not supported. | Yes. Send email, outbound messages, and call external systems or APIs. |
| Use post-save field values | No. Salesforce sets the values of system-populated fields, such as Last Modified Date or Created Date, after it saves the record to the database. | Yes. Record ID, Last Modified Date, Created Date, and other system fields are available. |
| Available elements | Limited: Assignment, Decision, Get Records, and Loop only. | All: Create Records, Update Records, Send Email, subflows, and so on. |
| Performance | Up to 10 times faster with no extra save. | Runs in the background after the save completes and can have extra save operations. |