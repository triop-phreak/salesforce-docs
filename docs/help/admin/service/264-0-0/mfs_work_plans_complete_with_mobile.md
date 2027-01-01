---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5eebcc5de0cb4217954184ac579d46989e9e43bd3ccda210e7fe25eb5ed310e
title: View and Complete Work Plans on the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_work_plans_complete_with_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_work_plans_complete_with_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dda80b888b39ba9989b6c52f915decf8d03cce92ef8b633c022310aabcf95cb7
description: Front-line workers can use the Field Service mobile app to view and complete work plans. Using the Work Plans tab, they can complete assignments quickly and accurately.
products:
  - Field Service
release: "264"
---
# View and Complete Work Plans on the Field Service Mobile App

Front-line workers can use the Field Service mobile app to view and complete work plans. Using the Work Plans tab, they can complete assignments quickly and accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123262e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123262e72 ">To view and update work plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123262e72 ">Read and Update permissions on the work plans object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123262e72 ">To run flows associated with work steps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123262e72 ">Run Flows permission or the Flow User field enabled on the user detail page AND
              View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

The Work Plans tab displays all the work plans associated with a work order and its related work order line items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If a work order doesn’t have related work plans, the Work Plans tab is hidden.

1. On the home screen of the Field Service app, tap a service appointment.
2. To view the work plans associated with your work order and all its related work order line items, tap the Work Plans tab. If the tab doesn’t show right away, pull down to refresh the work order page.
    
    Work plans associated with a work order are grouped and displayed first on the Work Plans tab. Work plans associated with work order line items are grouped by their parent work order line item and displayed at the bottom of the Work Plans tab. The work order line item ID is displayed in the work plan header.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can view the work plans and work steps associated with a work order and its work order line items using the work order’s Related tab. You can also view work plans related to work order line items from the Work Plans tab on the work order line item’s page.
3. Expand a work plan to view its details and its associated work steps.
4. On the work plan, view the progress of the work plan on the progress ring. The progress ring is updated based on the real-time progress of the work plan.
5. To edit or view the details of a work plan, tap the overflow menu of the work plan.
6. On the work step, view the status of a step on the step’s status icon. You can also view different fields associated with the step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If more than one field is displayed for a work step and the text in the first field is long, the second field doesn’t display.
7. To view the details page of a work step, tap the name of the step. Here, you can find the description and other information related to the step.
8. To edit the information on the work step detail page, tap the overflow menu of a work step, and select **Edit Work Step**. From the overflow menu, you can also mark a step Not Applicable or Complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If you don’t have permission to edit a work plan, a lock icon ![Lock Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_work_plans_lock_icon.png) is displayed for all its associated work steps. The lock icon indicates that you can view these steps but you can’t update the status or other fields on the step.
    
    To hide the Not Applicable action from the work step’s overflow menu, from Setup, go to Work Plans and select **Hide the Not Applicable option on Work Steps**. The setting is off by default. After you save, the change reaches mobile devices on the next sync, so technicians don’t need to log out and back in, and the action stays correctly hidden even when they work offline. Not Applicable remains a valid work step status that you can still set through record edits, the API, Apex, flows, and data import.
9. To mark a work step’s status completed, tap the gray circle next to the work step name, or select **Complete** on the work step’s overflow menu.
    
    If the step is a simple instruction such as “Put on your safety gear”, we mark the step’s status as completed. If the step includes a quick action or a field service mobile flow, selecting **Complete** starts it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If a step includes a quick action or flow, an action icon ![Action Indicator Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_work_plans_action_indicator_icon.png) is displayed next to the status icon. The action icon indicates that an action or flow starts after tapping **Complete**. If a step’s quick action or flow fails to load, an error icon ![Error Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_work_plans_error_icon.png) is displayed next to the status icon.
    
    When a flow or quick action is completed, we change the status of the work step to Complete. Completed work steps remain on the work plan record. To let mobile workers manually override work step autocompletion, from Setup, go to Work Plans. Select **Manually update a work steps status when flows are launched**. Work steps default to autocomplete when this setting isn’t selected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Tapping a completed work step relaunches the quick action or flow associated with that step. Tapping a completed work step with no associated quick action or flow resets the status of that step to New.
10. You can set different statuses to a work step by tapping the overflow menu of the step and selecting **Edit Work Step**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To edit a work step, turn on **Enable Full Edit on Records** under Field Service Mobile Settings.
    
    On the Status section of the details page, select the relevant status, and tap **Save**.

#### See Also

- [Set Up Field Service Work Plans](https://help.salesforce.com/s/articleView?id=service.fs_work_plans_create_parent_page.htm&release=264.0.0&type=5 "Learn how to create and use Field Service work plans to deliver consistent service.")
- [View and Complete Work Plans](https://help.salesforce.com/s/articleView?id=service.fs_work_plans_view_and_complete.htm&release=264.0.0&type=5 "Back-office workers can view and complete work plans on their desktop.")
- [Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)