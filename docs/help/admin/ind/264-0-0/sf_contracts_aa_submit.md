---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a997f4955605450d796905560956a147b24bfb494b1d5eea9a82a9bffe3df206
title: Submit a Contract for Approval by Using Advanced Approvals for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_aa_submit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_submit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8433d09f3e387eeda796e62c3743c0768c7b532b65b1a1c3248c585680166484
description: Generate a contract document, submit it for approval, and manage the approval request.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Submit a Contract for Approval by Using Advanced Approvals for Salesforce Contracts

Generate a contract document, submit it for approval, and manage the approval request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44338e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44338e74 ">To submit a contract for approval by using the advanced approval process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44338e74 ">
              <p>CLM Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure that the contract type is configured with an advanced approval flow.
- Make sure that you have permission to submit contracts for approval.

1. Generate and check in the contract document.
    1. Open the contract record.
    2. Click **Create Contract**.
    3. Select a template and generate the contract document.
        
        Wait for document generation to complete.
    4. Check in the document.
2. Submit the contract for approval.
    1. Review the contract document.
    2. Click **Submit for Approval**.
        
        Submitting the contract updates the contract status to In Approval and invokes the approval flow when it’s mapped through Contract Type Config.
3. Monitor approval progress.
    1. Open the contract record.
    2. Click the **Advanced Approvals** tab.
    3. View assigned approvers and approval status.
        
        Approval assignments reflect the conditions and logic defined in the approval flow. You can track progress from the contract record and act if updates are required.
4. If needed, recall the approval request.
    1. Open the approval record from the Advanced Approvals tab.
    2. Click **Recall**.
        
        Recall ends the approval process. Configure the approval flow to update the contract status and return the contract to an editable state, such as Draft.