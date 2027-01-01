---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06d97fbd2a7fd37eb22d9cf2eae4f079c983ccde0c51058d9b753c8ad6d75a14
title: Complete Work with Work Plans Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_complete_plans_with_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_complete_plans_with_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b09d4535882a542e9866362a2e9efff63746dd26a5c292e6a90d8af2dea4bae
description: The Work Plans component displays the work plans and work steps associated with the work order or work order line item. You can use it to view and complete assignments quickly and accurately.
products:
  - Field Service
release: "264"
---
# Complete Work with Work Plans Lightning Web Component

The Work Plans component displays the work plans and work steps associated with the work order or work order line item. You can use it to view and complete assignments quickly and accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16773e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">To view the work plan record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">Read on Execution Order, Name, and Work Order Line Item fields</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">To view the work step record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">Read on Execution Order, Action Definition, and Action Type fields</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">To update the work step record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e72 ">Update on Status and Status Category fields</td>

          </tr>
        </tbody>
      </table>

1. On the Work Plans component, expand the relevant work plan record to view its details and its associated work steps.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Keep in mind that only the first two fields load from the Work Steps related list on the Work Plan. Also, enabling the **Work Order only** toggle filters your view to show just top-level work plans—turn it off if you need to see child-level plans.
    
    ![Work Plans Lightning Web Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_work_plans_complete_with_lightning_web_component.png)
2. On the work plan record, view the progress of the work plan on the progress ring. The progress ring is updated based on the real-time progress of the work plan.
3. On the work step record, view the status of the step on the step’s status icon.
4. To mark a step’s status completed, click **Complete** on the work step record, or select **Complete** on the action menu of the step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note You can also mark a step Not Applicable on the work step’s action menu.
    
    If the step is a simple instruction, such as “Put on your safety gear”, we mark the step’s status as completed. If the step includes a quick action or a field service mobile flow, selecting **Complete** starts it. When a quick action starts, we change the work step’s status to Complete when the action is completed. When a flow starts, the status changes according to the way the flow is configured. Completed work steps remain on the work plan record.

#### See Also

- [Introducing Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)