---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c15ebd83bfaf9722ce449f9298d2f90aa05d80d3bcdc9304bbd9ad95a251dd
title: "Example: Automate Order Submission for Fulfillment"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_example_automate_order_submission_for_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_example_automate_order_submission_for_fulfillment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba8532df83349e33519ee98b3d965a08d3a594b9a9b49ce17886bd3ab6ff4b5
description: Create a record-triggered flow to submit Revenue Cloud orders to Dynamic Revenue Orchestrator automatically when users activate the orders. Automation makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified status criteria.
products:
  - Revenue Cloud
release: "264"
---
# Example: Automate Order Submission for Fulfillment

Create a record-triggered flow to submit Revenue Cloud orders to Dynamic Revenue Orchestrator automatically when users activate the orders. Automation makes sure that all eligible records enter the fulfillment pipeline immediately upon meeting specified status criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66309e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">To submit orders to Dynamic Revenue Orchestrator and call the invocable
              actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66309e72 ">Submit Transaction User </td>

          </tr>
        </tbody>
      </table>

## Create a Record-Triggered Flow

Configure the initial trigger and entry conditions for the order object.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start from Scratch** and click **Next**.
4. Select **Record-Triggered Flow** and click **Create**.
5. Select **Order** as the object.
6. Select **A record is updated** for the trigger configuration.
7. In the Set Entry Conditions section, specify these details.
    - Condition Requirements: All Conditions Are Met (AND)
    - Field: Status
    - Operator: Equals
    - Value: Activated
8. Select **Only when a record is updated to meet the condition requirements** for the run frequency.

## Add a Component to Get Application Usage Type Assignment Records

Find the specific application usage assignment to verify the record type.

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg).
2. Find and select **Get Records**.
3. Enter Get Application Usage Type for the label and Get\_Application\_Usage\_Type for the API name.
4. Select **Application Usage Assignment** as the object.
5. Add these filter conditions.
    - Field: RecordId
    - Operator: Equals
    - Value: {!$Record\_\_Prior.Id}
6. Click **Add Condition** and specify these filter conditions.
    - Field: AppUsageType
    - Operator: Equals
    - Value: RevenueLifecycleManagement
7. Select **Choose fields and assign variables (advanced)**.
8. In the Record field, select **New Resource**.
9. Specify these details for the new resource.
    - Resource Type: Variable
    - API Name: ApplicationUsageAssignmentRecord
    - Data Type: Record
    - Object: Application Usage Assignment
10. Click **Done**.

## Add a Decision to Check for Revenue Cloud Records

Verify that the record belongs to the Revenue Lifecycle Management usage type before proceeding.

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg).
2. Find and select **Decision**.
3. Enter Revenue Lifecycle Management Record? for the label and Is\_Revenue\_Lifecycle\_Management\_Record for the API name.
4. Specify these outcome details.
    - Label: Revenue Lifecycle Management Record
    - API Name: Revenue\_Lifecycle\_Management\_Record
    - Condition Requirements: All Conditions Are Met (AND)
    - Resource: !ApplicationUsageAssignmentRecord.Id
    - Operator: Does Not Equal
    - Value: !$GlobalConstant.EmptyString

## Add an Action to Submit Orders to Dynamic Revenue Orchestrator

Invoke the fulfillment submission for the qualified record.

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg) in the Revenue Lifecycle Management Record branch.
2. Find and select **Action**.
3. Specify these action details.
    - Action: Submit Order
    - Label: Submit Order Action
    - API Name: Submit\_Order\_Action
    - Order ID: {$Record\_Prior.Id}
4. Click **Done**.
5. Save your changes.
6. Enter a label and API name for the flow and save again.
7. Activate the flow.

![A screenshot of the order submission flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_SubmitOrderforFulfillment.png)

To add the Fulfillment Plan and Orchestration Submission Status fields, edit order page layouts. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

#### See Also

- [Create or Update Asset From Order Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_create_update_asset_from_order.htm?q=Endpoint)