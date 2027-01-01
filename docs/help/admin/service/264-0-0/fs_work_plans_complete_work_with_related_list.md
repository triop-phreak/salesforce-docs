---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d31bfda593980089edee9a74b610c9297bbd5141f795f9b9f403e4220f16b715
title: Complete Work with the Work Steps Related List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_complete_work_with_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_complete_work_with_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34befa36fdd91854196d80bd19d020ed2ebd3ffadcb116d3272655e96a6c960f
description: Use the work steps related list associated with a work order or work order line item to view and complete your work.
products:
  - Field Service
release: "264"
---
# Complete Work with the Work Steps Related List

Use the work steps related list associated with a work order or work order line item to view and complete your work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100018e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100018e72 ">To view work steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100018e72 ">Read on work plans</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100018e72 ">To update work steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100018e72 ">Edit on work plans</td>

          </tr>
        </tbody>
      </table>

1. On the work order or work order line item, open the work steps related list.
    
    The list shows steps from the plans and the recommended execution order.
2. On the action menu of a step, select **Complete**.
    
    ![Complete Work Step Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_work_plans_complete_with_related_list.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can also mark a step Not Applicable on the work step’s action menu.
    
    If the step is a simple instruction, such as “Put on your safety gear”, we mark the step’s status as completed. If the step includes a quick action or a field service mobile flow, selecting **Complete** starts it. For example, this step starts the Log a Call quick action.
    
    ![Log a Call Quick Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_work_plans_log_a_call_quick_action.png)
    
    When a quick action starts, we change the work step’s status to Complete when the action is completed. When a flow starts, the status changes according to the way the flow is configured. Completed work steps remain on the work step related list.

#### See Also

- [Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)