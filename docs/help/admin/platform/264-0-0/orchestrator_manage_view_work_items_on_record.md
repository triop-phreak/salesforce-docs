---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f26a593f3bf50c1ccc22711a89206b6af96e688eb2cbf7844aeef7cf556145
title: View Orchestration Work Items on Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_manage_view_work_items_on_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_manage_view_work_items_on_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 260fc38c662c72de1c1dd97ed2fcf9189cd9c50b12635f65c1dd357eb9a96b21
description: Assigned orchestration work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Orchestration Work Items on Records

Assigned orchestration work items appear directly on record pages in the Orchestration Work Guide component. Sort items by date, prioritize tasks, and track completion status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d335694e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d335694e64 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d335694e64 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

The Orchestration Work Guide shows assigned orchestration work items on the record page of their related record.

While you're on the record page, the Orchestration Work Guide automatically refreshes to reflect changes to your orchestration work items. This refresh happens even when you aren't actively completing one. If you're assigned a new work item, it appears in the list with a New badge. Another user might complete an orchestration work item that's also assigned to you, such as one assigned to a shared group or queue. When that happens, the item stays in your list, but it's disabled and shows an Outdated badge. Badges and completed work items remain visible until you view or complete an assigned work item. They also remain visible until you leave the record page or manually refresh it.

1. Go to a record that you have an assigned orchestration work item for.
2. To sort orchestration work items in the Orchestration Work Guide, click ![Sort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/sort_icon.png) and then select how you want to sort your assigned work.
3. To filter shown orchestration work items in the Orchestration Work Guide, click ![Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/search.png), and enter the term to search for.
    
    The Orchestration Work Guide lists only those work items with labels that include the specified search term.
4. To complete a work item:
    1. In the Orchestration Work Guide, click ![Expand](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png) for the item you want to complete.
        
        The screen flow opens in the Orchestration Work Guide.
    2. After you’ve finished the screen flow, click **Finish**.
        
        The work item status changes to Completed. If configured to open the next work item, the Orchestration Work Guide opens the next work item from the same orchestration run. Otherwise, the component shows a refreshed list of work items.
    3. If you select an item that you don’t want to complete, click ![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/back_arrow.png), and then click **OK**.
        
        You return to the list of work items in the Orchestration Work Guide.

#### See Also

- [Make Work Accessible to Assigned Users](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_make_work_accessible.htm&release=264.0.0&type=5 "When an orchestration runs an interactive step, it emails a notification to the assigned user, group, or queue. Credentialed Experience Cloud site visitors can see and access their assigned Flow Orchestration work items on the Orchestration Work Item List object page. Internal users and credentialed Experience Cloud site visitors complete their assigned work in the Work Guide.")