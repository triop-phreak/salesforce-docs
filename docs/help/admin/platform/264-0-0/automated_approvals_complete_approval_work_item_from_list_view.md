---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50ff0e08d8d01da94409e48fd9fa903ffd3f974e624724665f0c57a7c3ec42aa
title: Complete an Approval Work Item from the Approval Work Items List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automated_approvals_complete_approval_work_item_from_list_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automated_approvals_complete_approval_work_item_from_list_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69733982bcae66582d7cc99310b16fbf9f9f7315ebba523cb1042b3ab2177b64
description: Use the Approval Work Items list view to find and complete your assigned approval work items. From the list view, you can select the Review action to complete an approval work item with the default approval screen flow. You can also open the record to complete the approval work item with the screen flow that the approval step calls.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Complete an Approval Work Item from the Approval Work Items List View

Use the Approval Work Items list view to find and complete your assigned approval work items. From the list view, you can select the Review action to complete an approval work item with the default approval screen flow. You can also open the record to complete the approval work item with the screen flow that the approval step calls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d39808e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39808e61 ">To complete an approval work item by running a screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39808e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

Before you complete your approval work item, review the related record to confirm you have enough information to make your decision. The links in the Related Record column of the Approval Work Items list view open the page of the record awaiting approval.

#### See Also

- [View All Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_work_items.htm&release=264.0.0&type=5 "Use approval work item list views to see details about approval work items. Use the quick menu to approve or reject an approval work item without running the associated screen flow.")

## Open the Approval Work Items List View from the Approvals App

Use the Review My Approval Work Items tile in the Approvals app to open the Approval Work Items list view.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. On the Home tab in the Approvals app, click the **Review My Approval Work Items** tile.
    
    The Assigned Approval Work Items list view opens.
4. To see assigned and completed approval work items, from the dropdown list, select **All Approval Work Items**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note
    
    The list view shows approval work items based on your access. Without full access, the list view shows only approval work items assigned to you or that you completed.

Complete your assigned approval work item.

## Open the Approval Work Items List View from the App Launcher

Use the App Launcher to open the Approval Work Items list view directly.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approval, and then select **Approval Work Items**.
3. To see assigned and completed approval work items, from the dropdown list, select **All Approval Work Items**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note
    
    The list view shows approval work items based on your access. Without full access, the list view shows only approval work items assigned to you or that you completed.

Complete your assigned approval work item.

## Complete an Approval Work Item from the Record

Click the record link for your assigned approval work item to open the record awaiting approval. In the Orchestration Work Guide, complete your assigned approval work item. This method runs the screen flow that the approval step calls.

1. In the Approval Work Items list view, click the link in the Related Record column to view the record awaiting approval.
    
    The record page opens.
2. In the Orchestration Work Guide, complete your assigned approval work item.
    - If you have only one assigned approval work item for the record, the Orchestration Work Guide opens the screen flow automatically. Complete the screen flow and click **Next**.
    - If you have multiple, assigned approval work items for the record, the Orchestration Work Guide shows a list of your assigned work items. Click ![Open work item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png) next to the work item that you want to complete. Complete the screen flow and click **Next**.

The Orchestration Work Guide refreshes.

- If you have remaining assigned approval work items, the Orchestration Work Guide shows an updated list of them.
- If you have only one assigned approval work item, the Orchestration Work Guide automatically opens the screen flow.
- If you completed your assigned approval work items, the Orchestration Work Guide shows a message that you have no assigned work items for the record.

## Complete an Approval Work Item With the Review Action

Select the Review action for your assigned approval work item to complete it with the default approval screen flow. The screen flow that the approval step calls doesn't run when you use the Review action.

1. In the Approval Work Items list view, select **Review** for the item to complete.
    
    The default approval screen flow opens in a window.
2. For Decision, select **Approve the work item** or **Reject the work item**.
3. (Optional) Enter comments about your decision.
    
    Unlike comments made in replies to email notifications, comments entered here have no line restrictions or length limits.
4. Click **Confirm**.
    
    The Review Approval Work Item window closes.

Refresh the Approval Work Items list view to see the statuses of your assigned approval work items.