---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e656c2c8157a3fc0faa5cc4af206faa96ab2904a89856b45a06b13d355863c71
title: Compare Flow Versions to Track Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_manage_compare_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_manage_compare_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36309bb912364eb0f4bb4eb0edfefcf49ed048f1c2cd51a1fb8c003e37af007c
description: Quickly identify differences between any two flow versions of the same flow directly from Flow Builder or the Automation app. You can catch issues when modifying complex flows, review changes more efficiently, and maintain a clear view of changes. You can compare versions of autolaunched flows, screen flows, scheduled-triggered flows, platform event-triggered flows, and record-triggered flows. To review saves within the same flow version, use Flow Edit History instead.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Compare Flow Versions to Track Changes

Quickly identify differences between any two flow versions of the same flow directly from Flow Builder or the Automation app. You can catch issues when modifying complex flows, review changes more efficiently, and maintain a clear view of changes. You can compare versions of autolaunched flows, screen flows, scheduled-triggered flows, platform event-triggered flows, and record-triggered flows. To review saves within the same flow version, use Flow Edit History instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d372503e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d372503e59 ">To compare flow versions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d372503e59 ">
              <p>View Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

## Select Flow Versions to Compare

1. To compare flows from the Automation app, click **Flows**.
2. From the Flows list view, flow's details page, or versions page, click the flow's actions, and select **Compare Versions**.
    
    ![Flows list view that highlights the Compare Versions option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_manage_compare_menu_flows_listview.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note This option is only available if the flow has two or more versions.
    
    To compare flow versions in Flow Builder, from the list of flow versions in Flow Builder, click **Compare Versions**.
    
    ![The Compare Versions option in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_manage_compare_menu_flow_builder.png)
3. Choose the two flow versions that you want to compare.
    
    ![The fields to select two flow versions in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_manage_compare_versions.png)
    
    One flow version is the base flow version, and the other is the target flow version. For example, Version 2 is the base flow version and Version 3 (Latest) is the target flow version. If you compare flow versions from the Flows list view, the default target flow version is the active version. If there's no active version, then the default target flow version is the latest version.

## Review Comparison Results

1. View comparison results.
    
    If the two flow versions are identical, no comparison results appear because there aren't any changes to show. The header shows the target flow version's modified date, the user who made the modification, and a summary of all changes. In the table view, each row shows the element label, API name, and the type of change.
    
    ![The comparison results in Flow Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/fvc_change_list.png)
    
    By default, the comparison results show only changed items. To show all items whether or not they're changed, deselect **Show Only Changed Items**.
    
    ![The Show Only Changed Items option that's deselected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_manage_compare_results_options.png)
2. Understand the different change types in the results.
    
    The comparison results show flow, element, and resource changes relative to the target flow version.
    
    - Added: The item's API name and type like the Get Records element doesn't exist in the base flow version.
    - Removed: The item's API name and type like the Get Records element doesn't exist in the target flow version.
    - Updated: The item's properties changed in the target flow version.
    - Changed Connector: The element's connector to the next or previous element was changed in the target flow version. The element isn't changed in the target flow version.
    - An element's API name and type uniquely identify it across the flow. For example, if the base flow version includes an element type and API name and the target flow version includes a different element type but the same API name, the element with the same API name appears removed from the base flow version and added in the target flow version. Similarly, if an element's API name changes in the target flow version, the element appears removed in the base flow version and added in the target flow version.
    - Comparison results show changes to component properties, but not to their order in a screen element. For example, when you move a Display Text component to a different position, the comparison results don't show this. If the only change in the flow is the component order, the comparison results are empty.
    - End elements: End elements don't appear as rows in the comparison results because they don't have related configurations to compare. If you compare a flow version saved before API version 68.0 with a version saved in API version 68.0 or later, End elements don't appear as changes.
3. Click an element's label to see more information about changes to an item.
    
    ![The change details of an element in the target flow version](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_manage_compare_view_details.png)
    
    - The details don't include information about related records from the Get Records element or AI for the Decision element.
    - The details support changes for:
        - These flow properties: Flow API Name, Flow Label, Description, How to Run the Flow, Source Template, Template, Overridable, Original Flow, Trigger Order, and Enable persistent logging for this flow.
        - These field data types: String, Number, Date, Date/Time, Time, Boolean, a merge field that references a value, formula expression, and Salesforce record ID. Unsupported data types show as Unviewable Value.
    - If the Condition Requirement to Execute Outcome field in an element is changed with Custom Condition Logic Is Met, the change shows the number of the conditions. For example 1 AND 2.
    - If a change affects what connects to an End element, Changed Element Connections shows the change on the element that connects to the End element in each version. An End element always appears as End.
    
    ![Changed Element Connections section that shows Create\_Lead (Added) as a previous element and End (Added) as a next element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/end_in_fvc_connected.png)

## Share Comparison Results

Share direct links to flow comparison results or use them to access specific comparisons. The comparison results URL contains query parameters that identify the specific flow and the two versions being compared.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you edit the flow from the comparison results page, the query parameters are cleared.

- flowId: Specifies the unique flow version ID. If this query parameter isn't present, the New Automation window appears.
- compareBaseFlowId: Specifies the ID of the base flow version of the flow.
- compareTargetFlowId: Specifies the ID of the target flow version of the flow.

Use the complete URL format for sharing comparison results.

A complete URL example is:

`https://yourDomain.my.salesforce.com/flowBuilder.app?flowId=301YT0000000000000&compareBaseFlowId=301YT0000000000001&compareTargetFlowId=301YT0000000000002`.

If a URL doesn't include a base flow version, target flow version, or a version ID is invalid, the comparison page opens but the base flow version is empty. To compare flow versions, select a valid flow version.