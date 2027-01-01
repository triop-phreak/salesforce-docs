---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab215b126e2e323f4243d7ea750e9ca2bdddecf475a6abaeb0d58d02881d627f
title: Configure Advanced Approvals for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_aa_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_aa_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc31875af4df16d5607c64211f3d4f86d185b34ef541eac699deab9fbc399b0
description: Set up contract approval workflows by associating approval flows with contract types, configuring approver resolution, and defining lifecycle actions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Advanced Approvals for Salesforce Contracts

Set up contract approval workflows by associating approval flows with contract types, configuring approver resolution, and defining lifecycle actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63757e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63757e74 ">To configure advanced approvals for contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63757e74 ">CLM Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&type=5&language=en_US).
- Verify that Advanced Approval is enabled and configured in your org. Advanced Approvals is included with Salesforce Contracts (CLM) licenses.
- Identify contract types that require approval workflows.
- Assign CLM Runtime permissions to users who submit the contract for approval.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note For Flow design and approval stage configuration, see [Advanced Approvals in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.approvals_advanced_approvals.htm&type=5&language=en_US).

1. Create an approval flow.
    1. From the App Launcher, find and select **Approvals**.
    2. Click **Create Flow Approval Process**, and then select **Start from Scratch**.
        
        The Autolaunched Flow Approval Process (No Trigger) opens. See [Example: Configure an Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&type=5&language=en_US).
    3. Define approval stages within the flow.
        
        Design the approval flow with a main path and a recall path to handle contract updates. In the recall path, configure a status update stage to change the contract status from In Approval to Draft. Use conditions such as contract value thresholds to determine when specific approval steps run. See [Design an Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_building_blocks_of_advanced_approvals.htm&type=5&language=en_US).
        
        - Add serial or parallel approval steps
        - Configure entry conditions based on contract data
    4. If needed, you can add Apex actions to evaluate complex conditions.
    5. Add approval actions such as Approve, Reject, and Recall.
    6. Activate the flow.
        
        The approval flow runs only when it’s mapped through Contract Type Config. The Flow runs as an autolaunched flow (no trigger) and runs when you submit a contract for approval.
2. Associate a flow with a contract type.
    1. From Setup, enter Contract Type Config in the Quick Find box, and then select it.
    2. Click **New**, and select a contract type.
    3. Set the usage type to **Approval Setting**.
    4. Set Config Type to Advanced Contract Approval Flow Name.
    5. To associate the flow you created earlier to this contract config, enter the flow API name in the Config Value.
    6. Click **Create** to save your changes.
        
        This step maps the approval flow to run during contract submission.
3. Configure smart approval logic.
    
    Define conditions to skip previously approved steps when contract values remain unchanged.
    
    1. Open the approval flow.
    2. Add conditions to evaluate attributes, such as total price or key terms.
    3. Define which approval steps to skip when conditions remain unchanged or meet thresholds.
    4. Activate the updated flow.
4. Configure recall behavior.
    1. Open the approval flow and add a recall path to handle recall actions in the approval flow.
        
        See [Add Recall Actions to a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_add_recall_path.htm&type=5&language=en_US).
        
        ![Recall path in a contract approval flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/advanced_approvals/sf_contracts_aa_recall.png)
    2. Add an Update Records action in the recall path.
    3. Update the contract status to Draft.
        
        Recall ends the approval process and updates the contract based on the logic defined in the approval flow.
5. Configure cancel behavior.
    
    Configure how the contract status updates when a user cancels an approval request.
    
    1. Create a record-triggered flow on the Approval Submission object.
    2. Configure the flow to run when a record is updated.
        
        Use the same pattern to configure contract status updates for other approval actions. For example, set the status to Negotiating for Approved and Rejected for Rejected.
        
        ![Record-triggered flow setup for Cancel action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/advanced_approvals/sf_contracts_aa_cancel.png)
    3. Add entry conditions to run the Flow when the approval submission status changes to Canceled.
    4. Retrieve the related contract record by using the relationship from the Approval Submission record, and add an Update Records element to update the contract.
    5. Set the contract status to Draft.
        
        Cancel ends the approval process. The record-triggered flow updates the contract status so that the contract lifecycle reflects the cancellation outcome.
    6. If needed, add a decision element to handle multiple approval outcomes.
        
        You can extend this configuration by using a Decision element in the same flow to handle other approval outcomes. For example, update the contract status based on approval status values such as Approved or Rejected.
        
        ![Decision element to handle multiple approval outcomes in a single flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/advanced_approvals/sf_contracts_aa_decision.png)
6. Configure email notifications.
    1. Add email actions in the approval flow by using text templates for dynamic content such as Contract ID and total price.
    2. Turn on email reply handling to process approval responses.
7. Test the end-to-end flow.
    1. Create or open a contract associated with the configured contract type.
    2. From the CLM view document experience, click **Submit for Approval**.
        
        Use **Submit for Approval** in the CLM view document experience. Don’t use the standard Submit for Approval action.
    3. Verify that the flow:
        
        - Invokes the correct approval flow.
        - Assigns approvers correctly.
        - Runs approval stages as expected.
        - Updates contract status correctly for approve, reject, recall, and cancel actions.

#### See Also

- [Begin Using Advanced Approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_manage_advanced_approvals.htm&type=5&language=en_US)
- [Customize Pages for Approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_design_advanced_approvals.htm&type=5&language=en_US)
- [Design an Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_building_blocks_of_advanced_approvals.htm&type=5&language=en_US)