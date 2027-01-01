---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aed9caaf2295d4c3badc8eb44114633bdc06e984b4265a59d707bbb80f9ed97
title: Set Up Dynamic Revenue Orchestrator in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_dynamic_revenue_orchestrator_for_communications_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_dynamic_revenue_orchestrator_for_communications_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3582037443e400710773cb6bc4221611c231d0ffce6266194e1efd0c1a697965
description: To automate order submissions and streamline order fulfillment by invoking Dynamic Revenue Orchestrator with a record-triggered flow, integrate Dynamic Revenue Orchestrator with Revenue Cloud for Communications. This coordination across multiple systems helps accelerate the launch of new products by using reusable orchestration models.
products:
  - Communications
release: "264"
---
# Set Up Dynamic Revenue Orchestrator in Revenue Cloud for Communications

To automate order submissions and streamline order fulfillment by invoking Dynamic Revenue Orchestrator with a record-triggered flow, integrate Dynamic Revenue Orchestrator with Revenue Cloud for Communications. This coordination across multiple systems helps accelerate the launch of new products by using reusable orchestration models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36321e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36321e71 ">To turn on Dynamic Revenue Orchestrator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36321e71 ">DRO Admin User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36321e71 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36321e71 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

## Enable Dynamic Revenue Orchestrator

1. From Setup, in the Quick Find box, enter Dynamic Revenue Orchestrator Settings and select it.
2. Turn on Dynamic Revenue Orchestrator.
    
    See [Turn On Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_turn_on_dynamic_revenue_orchestrator.htm&language=en_US).

## Assign Permission Sets

Assign ‌these permission sets to use Dynamic Revenue Orchestrator in Revenue Cloud for Communications.

- DRO Admin User
- Fulfillment Designer
- Fulfillment Manager/Operator
- Submit Transactions and Fulfillment User
- Submit Transaction User

See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

## Invoke Dynamic Revenue Orchestrator by Using Record Based Triggered Flow

Invoke Dynamic Revenue Orchestrator when a record is created or updated. Create a record-triggered flow to automate the fulfillment of assets for orders. When the record is created or updated, the flow creates a service account and submits the order for fulfillment.

Before you begin, make sure that the standard Order to Asset flow without Dynamic Revenue Orchestrator is inactive in your org. See [Incorporate Multirecipient Functionality in the Assetize Order Flow](https://help.salesforce.com/s/articleView?id=ind.comms_incorporate_multirecipient_functionality_in_the_assetize_order_flow.htm&language=en_US).

1. Create a record-triggered flow that automatically submits orders to Dynamic Revenue Orchestrator when the orders are activated.
    
    See [Example of How to Automate Order Submission for Fulfillment](https://help.salesforce.com/s/articleView?id=ind.qocal_example_automate_order_submission_for_fulfillment.htm&language=en_US).
2. To create a service account by using an invocable action, click ![Create Service Account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/create_decision_table.png) before the submit order invocable action.
    
    ![Create Service Account for Order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/create_service_account_for_order.png)
3. Select **Actions** and then select **Create Service Accounts for Order** invocable action.
4. Enter label and API name for the invocable action.
5. Select **Prior Values of Triggering Order** > **Order ID** as the order ID.
6. Save and activate your flow.