---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1566891fdf809fe26b43c45ac9b984e7220a201e57f0dd72bafe74ddcff7acc5
title: Clone the Reset PIN Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_and_activate_the_reset_pin_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_reset_pin_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4f67aa0c08fbd947f759bf282286aec7a1395e727811d9a136488cfd5b7041
description: Show your users the step-by-step instructions to submit a Reset PIN request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Reset PIN Salesforce Flow

Show your users the step-by-step instructions to submit a Reset PIN request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240100e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240100e57 ">To clone the Reset PIN flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240100e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Reset PIN orchestration notifies the account that a PIN reset request was made, and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize the Process Reset PIN orchestration and add it to the Reset PIN service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Search for Process Reset PIN and select **Process Reset PIN** orchestration template.
4. Save your changes.
    1. Enter a label and a description for the orchestration.
    2. Enter ProcessResetPIN as the API name for the orchestration.
    3. Save your changes.
5. Refresh the Process Reset PIN orchestration page.
6. Save and activate the Reset PIN flow orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [\*Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)