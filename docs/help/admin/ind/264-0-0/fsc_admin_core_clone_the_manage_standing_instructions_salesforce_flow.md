---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 520d963472fe9267ed674c08f2dbcd7436e8720c969fb460979cb16960228fe4
title: Clone the Manage Standing Instructions Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_clone_the_manage_standing_instructions_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_the_manage_standing_instructions_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0238670bb3c079d81c3c179d3adc45082d3621540d40071b4c39c1461f8858ca
description: Show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Manage Standing Instructions Salesforce Flow

Show your users the step-by-step instructions to submit a Manage Standing Instructions request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157042e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157042e57 ">To activate the Manage Standing Instructions flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157042e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Manage Standing Instructions orchestration notifies the account that a Standing Instruction request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

You can customize and add the Manage Standing Instructions orchestration to the Manage Standing Instructions service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Search for Process Wealth Manage Standing Instructions and select **Process Wealth Manage Standing Instructions** orchestration template.
4. Save your changes.
    1. Enter a label and a description for the orchestration.
    2. Enter WealthManageStndInstr as the API name for the orchestration.
    3. Save your changes.
5. Refresh the Process Wealth Manage Standing Instructions orchestration page.
6. Save and activate the Process Wealth Manage Standing Instructions Flow orchestration.

#### See Also

- [Salesforce Help: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Salesforce Help: Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&type=5&language=en_US)