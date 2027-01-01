---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f26089d13f3ce8048b3672466edf631e794b29899728c5a42406a8858def5ca5
title: Create a Screen Flow to Add Rebate Types to a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_design_screen_flow_to_add_rebate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_design_screen_flow_to_add_rebate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c47890ebb5ab7540cddca8ebbfad5d9f710bd3033c9c5ce5d79516bc5244d103
description: Design a screen flow to automate the business process of adding eligible rebate types to a target record, such as a Sales Agreement. Account managers can select multiple rebate types from the Eligible tab of the Program Rebate Types panel and confirm the selections by adding the associated account to a rebate program. Using a flow ensures that reference records are created systematically, linking the transaction to the correct incentives.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create a Screen Flow to Add Rebate Types to a Sales Agreement

Design a screen flow to automate the business process of adding eligible rebate types to a target record, such as a Sales Agreement. Account managers can select multiple rebate types from the Eligible tab of the Program Rebate Types panel and confirm the selections by adding the associated account to a rebate program. Using a flow ensures that reference records are created systematically, linking the transaction to the correct incentives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d43126e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43126e63 ">To create and activate screen flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43126e63 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43126e63 ">To use the Rebates Infusion Card on a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43126e63 ">Run Flows AND Read on Rebate Programs</td>

          </tr>
        </tbody>
      </table>

Before you begin, ensure that the Rebate Management growth license is active and that your target object (e.g., Sales Agreement) has a page layout compatible with Lightning components.

1. From **Setup**, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**, select **Screen Flow**, and click **Create**.
3. Create the `CurrentRecord` input variable to identify the specific Sales Agreement.
    
    - Click **New Resource** and select **Variable**.
    - Enter `CurrentRecord` as the API Name.
    - Select **Record** as the Data Type and **Sales Agreement** as the Object.
    - Select **Available for input** and ensure **Allow multiple values** is deselected.
4. Create the `SelectedRebateTypes` collection variable to store the user's selections from the panel.
    
    - Create a new **Variable** resource named `SelectedRebateTypes`.
    - Select **Record** as the Data Type and **Program Rebate Type** as the Object.
    - Select **Available for input** and select **Allow multiple values (collection)**.
5. Add a **Loop** element to iterate through the selected rebate types.
    
    - Label: Looping Rebate Types.
    - Collection Variable: Select `SelectedRebateTypes`.
6. Add a **Create Records** element inside the loop to generate the association.
    
    - Label: Create Reference Records.
    - How to Set Record Fields: Manually.
    - Object: **Program Rebate Type Reference**.
    - Field Mapping:
        - Reference Object: Map to `{!CurrentRecord.Id}`.
        - Program Rebate Type: Map to the ID of the current item in the loop.
7. Click **Save**, name your flow (e.g., Add Rebates to Sales Agreement), and click **Activate**.

After activating the flow, you must add the **Program Rebate Types** Lightning component to the **Sales Agreement** record page. In the component properties, map the **Flow** field to your new flow and assign the `CurrentRecord` and `SelectedRebateTypes` variables to their respective component inputs.

- **[Add the Lightning Components for Rebates to Page Layouts](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_add_lightning_components_for_rebates_page.htm&release=264.0.0&type=5)**  
    After activating your screen flow, add the Program Rebate Types Panel to your record page to allow users to view and apply incentives.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [Flow Element: Screen](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen.htm&type=5&language=en_US)
- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)