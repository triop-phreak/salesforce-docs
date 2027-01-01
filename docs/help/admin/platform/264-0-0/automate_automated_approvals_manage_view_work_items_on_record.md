---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25e4f02308b57c65061c6554dd53c04158aaacd17d340c05a417c144b752ef14
title: View Approval Work Items on a Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_view_work_items_on_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_work_items_on_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96da8bb80273439e3fd4fc7f57f090b85f00594518773472ba90891dc1a0f3a7
description: Assigned approval work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Approval Work Items on a Record

Assigned approval work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109199e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109199e61 ">To review an approval work item:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109199e61 "><span>Run Flows</span></td>

          </tr>
        </tbody>
      </table>

Assigned approval work items are shown in the Orchestration Work Guide on the record page of their related record.

While you're on the record page, the Orchestration Work Guide automatically refreshes to reflect changes to your approval work items. This refresh happens even when you aren't actively completing one. If you're assigned a new approval, it appears in the list with a New badge. Another user might complete an approval work item that's also assigned to you, such as one assigned to a shared group or queue. When that happens, the item stays in your list, but it's disabled and shows an Outdated badge. Badges and completed work items remain visible until you view or complete an assigned work item. They also remain visible until you leave the record page or manually refresh it.

1. Go to a record that you have assigned approval work items for.
2. To sort approval work items in the Orchestration Work Guide, click ![Sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/sort_icon.png) and then select how you want to sort your assigned work.
3. To filter approval work items in the Orchestration Work Guide, click ![Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/search.png), and enter the term to search for.
    
    The Orchestration Work Guide lists only those approval work items with labels that include the specified search term.
4. To complete an approval work item in the Orchestration Work Guide:
    1. Click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png) for the item you want to complete.
        
        The associated screen flow opens in the Orchestration Work Guide.
    2. After you’ve finished the screen flow, click **Finish**.
        
        The approval work item status changes to Completed. If configured to open the next work item, the component opens the next approval work item from the same running flow approval process. Otherwise, the component shows a refreshed list of work items.
5. To go back when you select an approval work item that you don’t want to complete, click ![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/back_arrow.png), and then click **OK**.
    
    You return to the list of approval work items in the Orchestration Work Guide.