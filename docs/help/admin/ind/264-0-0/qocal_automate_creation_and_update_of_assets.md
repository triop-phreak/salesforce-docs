---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23280ebc4e529c392ef99f1c142a3e97db7a68e41ba1daaa75f5e59c2d873f94
title: Automate Asset Creation from Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_automate_creation_and_update_of_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ba4d14f683ff49c095ed1509b21ac123f423fa4a83a9781805c46064ac1893b
description: To ensure assets related to an order remain current, use flows to create and update them. When you activate Revenue Cloud orders, create a record-triggered flow that invokes the Create or Update Asset from Order flow action. Customize the flow or add more conditions to perform other actions.
products:
  - Revenue Cloud
release: "264"
---
# Automate Asset Creation from Orders

To ensure assets related to an order remain current, use flows to create and update them. When you activate Revenue Cloud orders, create a record-triggered flow that invokes the Create or Update Asset from Order flow action. Customize the flow or add more conditions to perform other actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118336e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118336e72 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118336e72 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118336e72 ">To activate object state definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118336e72 ">Assetize Order permission set</td>

          </tr>
        </tbody>
      </table>

![A screenshot of the order to asset flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qoc_order_to_asset_flow.png)

## Create a Record-Triggered Flow

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Record-Triggered Flow** and click **Create**.
4. Select **Order** as the object.
5. Select **A record is updated** for the trigger configuration.
6. In the Set Entry Conditions section, specify these details.
    - Condition Requirements: All Conditions Are Met (AND)
    - Field: Status
    - Operator: Equals
    - Value: Activated

## Configure Application Usage Type Assignment Records

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg).
2. Find and select **Get Records**.
3. Enter Get Application Usage Type for the label and Get\_Application\_Usage\_Type for the API name.
4. Select **Application Usage Assignment** as the object.
5. Add these filter conditions.
    - Field: RecordId
    - Operator: Equals
    - Value: {!$Record.Id}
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

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg).
2. Find and select **Decision**.
3. Enter Revenue Lifecycle Management Record? for the label and Is\_Revenue\_Lifecycle\_Management\_Record for the API name.
4. Specify these outcome details.
    - Label: Revenue Lifecycle Management Record
    - API Name: Revenue\_Lifecycle\_Management\_Record
    - Condition Requirements: All Conditions Are Met (AND)
    - Resource: {!ApplicationUsageAssignmentRecord.Id}
    - Operator: Does Not Equal
    - Value: {!$GlobalConstant.EmptyString}

## Add an Action to Create or Update an Asset

1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/order_to_asset_add_element.jpg) in the Revenue Lifecycle Management Record branch.
2. Find and select **Action**.
3. Specify these action details.
    - Action: Create or Update Asset from Order
    - Label: Invoke Order to Asset Action
    - API Name: Invoke\_Order\_to\_Asset\_Action
    - Order ID: {$Record.Id}
4. Click **Done**.
5. Save your changes.
6. Enter a label and API name for the flow and save again.
7. Activate the flow.