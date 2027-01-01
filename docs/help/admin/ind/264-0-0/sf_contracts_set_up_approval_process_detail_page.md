---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c99c22b120d3e94052126e12a3645ec85ef06801116b7050c7233e05c16daea8
title: Set Up Approval Process Detail Page For Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_approval_process_detail_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_detail_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01c05bf7d19dfdf3edf1970bccb3fa1ff8c4593ab04a445592b55e74f180fb71
description: After you create a contract approval process, define at least one approval step before you can activate it. The approval step specifies who receives the approval request and how the contract status changes on approval, rejection, or recall.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Approval Process Detail Page For Contracts

After you create a contract approval process, define at least one approval step before you can activate it. The approval step specifies who receives the approval request and how the contract status changes on approval, rejection, or recall.

This procedure continues from [Define a Contract Approval Process](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_contract_approval_process_name.htm&release=264.0.0&type=5 "Create a contract approval process that integrates with your contract state model. The approval process controls what happens to the contract status when a contract is approved, rejected, or recalled."). You configure an approval step, then define field updates for each outcome (approved, rejected, recalled) so that the contract status automatically reflects the result.

1. From Setup, in the Quick Find box, enter Approval Processes.
2. Click **Approval Processes**.
3. In the **Manage Approval Processes For** dropdown, select **Contract**.
4. Click the approval process that you created.
5. In the **Approval Steps** section, click **Add Approval Step**.
6. In Step 1 (Enter Name and Description), enter these details:
    1. **Name**: Enter a name for the step. For example, Step1.
    2. **Unique Name**: Enter a unique API name. For example, Step1.
    3. **Description**: Enter a description of the step.
    4. **Step Number**: Enter 1.
7. Click **Next**.
8. In Step 2 (Specify Entry Criteria), select **All records should enter this step** and click **Next**.
    
    This ensures every contract submitted for approval goes through this step. You can add filter conditions later to route specific contracts to different approval steps.
9. In Step 3 (Select Assigned Approver), configure the approver and rejection behavior:
    1. In the **Assign Approver** section, select **Automatically assign to approver(s)**.
        
        This option routes the request to a designated approver without requiring the submitter to choose. Alternatively, select **Let the submitter choose the approver manually** if your process requires the contract owner to select the reviewer at submission time.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note If you select manual approver assignment, submitters must use the **Submit for Approval** option in the dropdown menu next to the New Note button. Do not use the Submit for Approval button on the Documents tab of the contract record.
    2. Optionally, select **The approver's delegate may also approve this request**.
    3. In the **Reject Behavior** section, select a rejection option:
        
        - **Perform all rejection actions for this step AND all final rejection actions. (Final Rejection)** — Use this option if a rejection at any step should immediately reject the contract.
        - **Perform ONLY the rejection actions for this step and send the approval request back to the most recent approver. (Go Back 1 Step)** — Use this option if you want to allow the previous approver to reconsider before a final rejection.
        
        For most implementations, select **Final Rejection** to keep the process simple.
10. Click **Save**.
11. Select **No, I'll do this later. Take me to the approval process detail page to review what I've just created** and click **Go**.
12. In the **Final Approval Actions** section, click **Add New** and select **Field Update**.
13. Enter these details in the New Field Update window:
    1. **Name**: Negotiating
    2. **Unique Name**: Negotiating
    3. **Description**: Add a description.
        
        The default object is Contract.
    4. **Field to Update**: **Status**
    5. For **A specific value**, select **Negotiating**.
    6. Save your changes.
14. In the **Final Rejection Actions** section, click **Add New** and select **Field Update**.
15. Enter these details in the New Field Update window:
    1. **Name**: Rejected
    2. **Unique Name**: Rejected
    3. **Description**: Add a description.
        
        The default object is Contract.
    4. **Field to Update**: **Status**
    5. For **A specific value**, select **Rejected**.
16. Save your changes.
17. In the **Recall Actions** section, click **Add New** and select **Field Update**.
18. Enter these details in the New Field Update window:
    1. **Name**: Draft
    2. **Unique Name**: Draft
    3. **Description**: Add a description.
        
        The default object is Contract.
    4. **Field to Update**: **Status**
    5. For **A specific value**, select **Draft**.
19. Save your changes.
    
    ![Approval process details page showing the configured approval step and field update actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_approvalprocessworkflow.png)
20. Activate the approval process:
    1. From Setup, in the Quick Find box, enter Approval Processes.
    2. Click **Approval Processes**.
    3. Click **Activate** next to the contract approval process you created.