---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7f7c0ad7bdf48c73debc783176ec4a16d8041ab6f191600d01abae1f465ca53
title: Job Candidates Classic Approval Process Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_useful_approval_processes_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_useful_approval_processes_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55afc7b26cb094192f9a8083c57d669312849dc8e42a4cf5ca3838ce3c91372f
description: When your company interviews candidates for a position, you can have several levels of approval before you can send an offer letter. Use this example to create a three-step classic approval process that requires approval from multiple management levels.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Job Candidates Classic Approval Process Example

When your company interviews candidates for a position, you can have several levels of approval before you can send an offer letter. Use this example to create a three-step classic approval process that requires approval from multiple management levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_useful_approval_processes_jobs__d5793e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

Prep Your Organization:

Before creating the classic approval process:

- If you don't yet have a custom object to track candidates, create a custom object and tab called Candidates. Add the appropriate fields such as Salary, Offer Extended (checkbox), and Date of Hire.
- To notify approvers about a pending approval request, create an email template. To direct users to the approval page in Salesforce, include approval process merge fields.

Create the Classic Approval Process:

Create a classic approval process on the Candidate custom object using the following specifications:

- Don't enter filter criteria because you want all submitted offers to be approved.
- Choose the Manager field as the next automated approver.
- Select the email template you created for this classic approval process.
- Choose the record owner or any other user that you want to be able to submit offer letters.
- Create these approval steps.
    1. Create a step named Step 1: Manager Approval:
        - No filter is necessary as you want all records to advance to this step.
        - In the Automatically assign to approver(s) option, select the manager of the user submitting the request.
        - If appropriate, choose The approver's delegate may also approve this request if you want to allow the user in the Delegated Approver field to approve requests.
    2. Create a step named Step 2: VP Approval:
        - No filter is necessary as you want all records to advance to this step.
        - To allow the manager to select the appropriate VP to approve the request, choose Let the user choose the approver.
        - If appropriate, choose The approver's delegate may also approve this request if you want to allow the user in the Delegated Approver field to approve requests.
        - Choose Perform ONLY the rejection actions for this step... so that the request returns to the manager for changes if the VP rejects the request.
    3. Create a step named Step 3: CFO Approval:
        - No filter is necessary as you want all records to advance to this step.
        - Choose Automatically assign to approver(s) and select the name of your CFO.
        - If appropriate, choose The approver's delegate may also approve this request if you want to allow the user in the Delegated Approver field to approve requests.
        - Choose Perform all rejection actions for this step AND all final rejection actions. (Final Rejection) so that offer letters rejected by your CFO are completely rejected.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip

- Consider creating the following final approval actions:
    - Email alert to notify the user who submitted the offer letter request.
    - Field update to select the Offer Extended checkbox.
- Consider creating this final rejection action:
    - Email alert to notify the manager that the offer can’t be extended.

Wrap Things Up:

- After you created the classic approval process, add the Approval History related list to the Candidates object page layout.
- Consider adding the Items To Approved related list to your custom home page layouts. The related list shows users all approval requests that are waiting for their response.
- If you have a sandbox, test the classic approval process, then activate it.

#### See Also

- [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&language=en_US)
- [Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_emailtemplates.htm&language=en_US)
- [Set Up a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&release=264.0.0&type=5 "If classic Approval Processes is the right automation tool for your business process, follow these high-level steps to create one for your org.")
- [Prepare Your Org for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_prep_org.htm&release=264.0.0&type=5 "Make sure that your users can submit their records for approval using classic approval processes, and consider how you can make it easy for approvers to respond to approval requests.")