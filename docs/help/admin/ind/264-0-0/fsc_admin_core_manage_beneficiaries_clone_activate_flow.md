---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f6016afa3ee2855e0fe7d97ca53a5ce2386208d986e7e8c23d95003f8b18516
title: Clone the Manage Beneficiaries Salesforce Flow for Wealth Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_clone_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_clone_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6692114d84e4f32c5955bf3cfffe227c5c743ffb5db69fa8f3bf68e3dab963a7
description: Show your users the step-by-step instructions to submit a Manage Beneficiaries request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Manage Beneficiaries Salesforce Flow for Wealth Banking Service Process

Show your users the step-by-step instructions to submit a Manage Beneficiaries request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161843e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161843e57 ">To clone the Manage Beneficiaries flow:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161843e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

The Process Manage Beneficiaries orchestration notifies the account that a Manage Beneficiaries request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Estate Planning orchestration to the Manage Beneficiaries service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Search for Process Wealth Manage Beneficiaries, and select the **Process Wealth Manage Beneficiaries** orchestration template.
4. Save your changes.
5. Enter a label and a description for the orchestration.
6. Enter WlthManageBenfProc as the API name for the orchestration.
7. Save your changes.
8. Refresh the Process Manage Beneficiaries orchestration page.
9. Save and activate the Manage Beneficiaries Flow orchestration.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&language=en_US)