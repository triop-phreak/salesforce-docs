---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7937a2f8bc7ac810f0f3c5ed37720ed8b3ea9301aca720249ba4266ffd62da7
title: Configure the Output Parameter for the Get Eligible Program Rebate Types Flow Action in Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_add_output_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_add_output_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 506284150305967c84b27e88f9513968aa2cff4e146b7f767c694fc9b221c757
description: The Get Eligible Rebate Types flow action has two output parameters, Resultant Rebate Types for API and Resultant Rebate Types for Flow. Use the Resultant Rebate Types for API parameter for API calls and the Resultant Rebate Types for Flow parameter when creating a flow with the GetEligibleRebateTypes invocable action.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Configure the Output Parameter for the Get Eligible Program Rebate Types Flow Action in Flow Builder

The Get Eligible Rebate Types flow action has two output parameters, Resultant Rebate Types for API and Resultant Rebate Types for Flow. Use the Resultant Rebate Types for API parameter for API calls and the Resultant Rebate Types for Flow parameter when creating a flow with the GetEligibleRebateTypes invocable action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41392e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41392e63 ">To create a flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41392e63 ">Rebate Management Admin permission set, Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
2. Click **New Flow**.
3. Select a flow type and then click **Create**.
4. Select the Freeform layout and then drag the Action element onto the canvas.
5. In the Action field in the New Action dialog, select the Get Eligible Program Rebate Types action and specify these details.
    
     
    | Field | Description |
    | --- | --- |
    | Label | The name for the action. |
    | API Name | The API name for the action. |
    | Reference ID | The input collection variable. Select `{!ReferenceObjectIDs}`. |
    | Limit | The limit for the eligible rebate type results. |
    | Offset | The offset for the eligible rebate type results. |
    | Applied Rebate Types Limit | The limit for the applied rebate types results. |
    | Applied Rebate Types Offset Input | The offset for the applied rebate types results. |
    | Manually assign variables | Select the checkbox to manually assign the output variables. |
6. In the Resultant Rebate Types for Flow field, click **New Resource**.
7. In the New Resource dialog, specify these details.
    
     
    | Field | Value |
    | --- | --- |
    | Resource Type | Variable. |
    | API Name | Specify an API name for the variable. |
    | Data Type | Apex-Defined. |
    | Apex Class | ConnectApi\_\_EligibleProgramRebateTypesOutput. |
    
    ![Add apex-defined output parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/rebates_output_parameter_ia.png)
8. Select the **Available for output** checkbox and then click **Done**.
9. In the New Action dialog, click **Done**.
10. Add other elements as required to the flow and save your work.