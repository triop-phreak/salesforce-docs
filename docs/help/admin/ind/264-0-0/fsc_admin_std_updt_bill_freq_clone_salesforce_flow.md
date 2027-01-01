---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc1b63ab25dad3560cdbd2f5284dfcb41ccc8e15db4cbc6309e77238df546056
title: Clone the Update Billing Frequency Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_updt_bill_freq_clone_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_updt_bill_freq_clone_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c41f50334d12c6b46d81ca715a141d846b4b4ff4fcc19706994c7311f6df22fa
description: Show your users the step-by-step instructions to submit a billing frequency update request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Update Billing Frequency Salesforce Flow

Show your users the step-by-step instructions to submit a billing frequency update request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d276563e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d276563e71 ">To clone the Update Billing Frequency flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d276563e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Update Billing Frequency orchestration notifies the account that an Update Billing Frequency request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Update Billing Frequency orchestration to the Update Billing Frequency service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select **Flow Orchestration Templates** from the list.
5. Find and select the **Process Update Billing Frequency** orchestration.
6. Save your changes.
7. Enter a label and a description for the orchestration.
8. Enter ProcUpdateBillingFreq as the API name for the orchestration.
9. Save your changes.
10. Refresh the Process Update Billing Frequency orchestration page.
11. Activate the flow orchestration.