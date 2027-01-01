---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 499c3693a12cca886a1e91557c32a4b0976d3a391ca216b9340a51b5b69a0768
title: Clone the Initiate Vehicle First Notice of Loss Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_vehicle_fnol_clone_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_clone_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9881cbb19b784688ba803aef6f8926b5750dd540fc0d6ae0a86da01d36135f14
description: Show your users the step-by-step instructions for submitting the Initiate Vehicle First Notice of Loss request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Initiate Vehicle First Notice of Loss Salesforce Flow

Show your users the step-by-step instructions for submitting the Initiate Vehicle First Notice of Loss request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201185e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201185e57 ">To clone the Initiate Vehicle First Notice of Loss flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201185e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process FSC INS Initiate Vehicle First Notice of Loss orchestration notifies the account that an Initiate Vehicle First Notice of Loss request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Initiate Vehicle First Notice of Loss orchestration to the Initiate Vehicle First Notice of Loss service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select **Flow Orchestration Templates** from the list.
5. Find and select the **Process FSC INS Initiate Vehicle First Notice of Loss** orchestration.
6. Save your changes.
7. Enter a label and a description for the orchestration.
8. Enter FSCINSVehicleFNOL as the API name for the orchestration.
9. Save your changes.
10. Refresh the Process Initiate Vehicle First Notice of Loss orchestration page.
11. Save and activate the Initiate Vehicle First Notice of Loss Flow orchestration.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&language=en_US)