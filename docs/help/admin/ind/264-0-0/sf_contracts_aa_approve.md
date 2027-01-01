---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c33cedb9f00ac63aaa7be3f60d945ba66e6859658a509477492c224b7e90204
title: Review and Approve a Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_aa_approve.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_approve.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f463e6fb51db6454372230be7f70efa58c392d5822ba0bfcb2853560412e96e
description: Review assigned approval requests, and advance or return the contract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Review and Approve a Contract

Review assigned approval requests, and advance or return the contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45807e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45807e72 ">To review and approve a contract for approval by using the advanced approval process: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45807e72 ">
              <p>CLM Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLMDigitalExperiencePartnerUser</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure that you’re assigned as an approver in the approval flow.
- Make sure that you have access to approval work items.

.

1. Access assigned approval requests.
    1. From the App Launcher, search for and select **Approval Work Items**.
    2. Select the assigned contract.
        
        You can also open the contract record and click the Advanced Approvals tab to view pending requests.
2. Review the contract.
    1. Open the contract record.
    2. Review contract details and document content.
3. Take an approval action.
    1. Click **Review**.
    2. Select one of these actions.
        
        - Approve: To accept the contract and move it to the next stage or complete approval based on Flow configuration.
        - Reject: To send the contract back for updates and stop the current approval stage based on Flow configuration.
        - Reassign: To assign the approval to another user, if necessary.
    3. If needed, enter your comments.
    4. Click **Confirm**.
4. To respond by using email.
    1. Open the approval notification email.
    2. Reply with Approved or Reject in the first line of the email.
        
        The response is processed only when the keyword appears in the first line.
5. Verify approval progress.
    
    1. Open the contract record.
    2. Click the **Advanced Approvals** tab.
    3. Review the approval stages, which can include:
        
        - Parallel approvals where multiple approvers act at the same stage.
        - Serial approvals where the next approver is assigned after the previous stage completes.
    
    After all required approvals are completes, the contract advances to the next lifecycle stage based on the approval flow configuration.