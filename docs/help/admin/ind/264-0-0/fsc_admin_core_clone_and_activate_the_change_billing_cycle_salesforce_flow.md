---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc2e899682958f7dd957b74953eb57b0718736c25ec60d3ffd7a3aca4982912c
title: Clone the Change Billing Cycle Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_change_billing_cycle_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_change_billing_cycle_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b42982ff40cf77e4a527fc1d4a438fdd01fec2efe6ed0aeeb5d21a4f556d895f
description: Give your users the step-by-step instructions for submitting a Change Billing Cycle request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Change Billing Cycle Salesforce Flow

Give your users the step-by-step instructions for submitting a Change Billing Cycle request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184012e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184012e57 ">To clone the Change Billing Cycle flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184012e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Change Billing Cycle orchestration notifies the account that a Change Billing Cycle request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Change Billing Cycle orchestration to the Change Billing Cycle service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Find and select the **Process Change Billing Cycle** orchestration template.
4. Save your changes.
5. Enter a label and a description for the orchestration.
6. Enter ProcessChgBillCycle as the API name for the orchestration.
7. Save your changes.
8. Refresh the Process Change Billing Cycle orchestration page.
9. Save and activate the Change Billing Cycle Flow orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)