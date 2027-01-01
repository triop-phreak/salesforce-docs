---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c66b3b32023e7f1f00c500eb3e97ae680aa5ce3bfa83f6ba858bd5fcd68b3f03
title: Create Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_create_approval_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e76590ebc8bb203a5d66be6f4137be7ec6b85f0d28a1461d8429e0215d3f704f
description: An approval process automates how records are approved. You can create an approval process for a task, email alert, field update, or outbound message.
products:
  - Nonprofit
release: "264"
---
# Create Approval Processes

An approval process automates how records are approved. You can create an approval process for a task, email alert, field update, or outbound message.

See [Add Automated Actions to an Approval Process](https://help.salesforce.com/articleview?id=approvals_automated_actions.htm&type=5).

- **[What is Your Approval Process?](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    Before you create an approval process, we recommend mapping out your process.
- **[(Optional) Consider Your Fields](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    Consider what fields you want to use in your approval process and make adjustments, if needed. For example, to assign a reviewed Funding Request to the Funding Program Manager for approval, you'll need to add a user lookup field to the Funding Request object.
- **[Build the Approval Process](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    Define the criteria for moving a record through an approval process such as the funding status.
- **[Define Approval Steps](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    Approval steps are milestones within your process that determine where the record moves next.
- **[Add Workflow Actions](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    Adding a workflow action is the last step to create an approval process. You can create an action for approvals as well as rejections.
- **[Activate the Approval Process](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&release=264.0.0&type=5)**  
    When you are ready to activate the approval process, click Activate. There can only be one active version of each approval process at a time. If you need to change anything in the approval process in the future, it must be deactivated.

## What is Your Approval Process?

Before you create an approval process, we recommend mapping out your process.

A few things to consider:

- Who submits the record for approval?
- When should a record be submitted for approval?
- How should an approver be notified there is a pending approval?
- Who needs to be included in the approval process?
- What are the approval steps?
- What are the criteria for each approval step?
- What needs to happen when the record is approved or rejected?

In our example, let's say you want to create an approval process for all reviewed Funding Requests to go to the Funding Program Manager for approval. We'll walk through how to set this up.

## (Optional) Consider Your Fields

Consider what fields you want to use in your approval process and make adjustments, if needed. For example, to assign a reviewed Funding Request to the Funding Program Manager for approval, you'll need to add a user lookup field to the Funding Request object.

Make sure to add the new field to the Funding Request page layout, then use Lightning Process Builder to populate the User field on the Funding Request object with the Funding Program Manager from the related Funding Program record. See [Lightning Process Builder](https://help.salesforce.com/articleview?id=process_overview.htm&type=5) in Salesforce Help for more information.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager**.
3. Select **Funding Request** from the list of objects.
4. Click **Fields & Relationships**.
5. Click **New**.
6. Select **Lookup Relationship**.
7. Click **Next**.
8. Select **User** from Related To.
9. Click **Next**.
10. Field Label and Field Name are auto-populated, but update them if you want another name for this field.
11. Optionally, enter a Description.
12. Optionally, enter Help Text.
13. Click **Next**.
14. Select the profiles that have edit access to the new field.
15. Click **Next**, then **Save**.

## Build the Approval Process

Define the criteria for moving a record through an approval process such as the funding status.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. From Setup, enter Approval in the Quick Find box, then select **Approval Processes**.
3. Select an object from Manage Approval Process For. For this example, select **Funding Request**.
4. Click **Create New Approval Process**, then select **Use Standard Setup Wizard**.
5. Enter a name in the Process Name field. For example, Funding Request Approval.
6. Press tab to autofill the Unique Name field.
7. Enter a description in the Description field, then click **Next**.
8. Specify the criteria a record must meet to be submitted for review and approval in Specify Entry Criteria. In this example, the Funding Request needs to be in a Reviewed status to continue to the Funding Program Manager for approval.
    
    1. Select **Funding Request: Status** from Field.
    2. Select **equals** from the Operator field.
    3. Enter Reviewed as the Value.
    
    ![Specify entry criteria](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_build_approval_process_1.png)
9. Click **Next**.
10. Optionally, you can add automated approvals by selecting a value from Next Automated Approver Determined By.
11. Select the Record Editability Properties. For example, select **Administrators ONLY can edit records during the approval process** to lock the record from edits outside of admins.
12. Click **Next**.
13. Search for then select a template from the Approval Assignment Email Template field. This notifies an approver that an approval request is assigned to them. This template is used for all steps in this process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)
    
    Note You can also set up approvals in Chatter. See [Let Users Respond to Approval Requests from Chatter](https://help.salesforce.com/articleview?id=approvals_chatter.htm&type=5) in Salesforce Help.
14. Configure the approval page layout by adding or removing Available Fields to Selected Fields. Fields added to the Selected Fields list display to the approver.
    
    ![Select fields to display](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_build_approval_process_2.png)
15. Click **Next**.
16. Select the users allowed to submit a Funding Request for approval. Refer to What Is Your Approval Process? to determine who should be allowed. In this example, the Funding Request Owner is selected by default.
17. Click **Save**.
18. With **Yes, I’d like to create an approval step** selected, click **Go!** to continue to Define Approval Steps.

## Define Approval Steps

Approval steps are milestones within your process that determine where the record moves next.

In our example, a Funding Request always needs approval from the Funding Program Manager. Let’s create an approval step for that scenario.

1. Enter a Name, such as Funding Program Manager Approval.
2. Press tab to autofill the Unique Name field.
3. Enter a description in the Description field.
4. Enter a Step Number if you have more than one step in your process.
5. Click **Next**.
6. Specify the criteria for the record to enter this approval step. For example, “All records should enter this step” submits every record for approval. If there are exceptions, select **Enter this step if the following**.
7. Click **Next**.
8. Select the approver based on the process you outlined. For example, select **Automatically assign to approver(s)** then search for and select a specific User to be the approver.
9. Click **Save**.
    
    ![Select assigned approver](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_define_approval_steps.png)
10. With **Yes, I’d like to create a new approval action for this step now**, click **Go!** to continue to Add Workflow Actions.

## Add Workflow Actions

Adding a workflow action is the last step to create an approval process. You can create an action for approvals as well as rejections.

In this example, we'll create a new approval task.

1. Select **Yes, I’d like to create a new approval action for this step now**.
2. Select **Task**.
3. Click **Go!**
    
    ![Create new approval task](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_add_workflow_actions_1.png)
4. Search for then select a user in the Assigned To field. For example, **Aileen Davis**.
5. Enter an identifiable Subject name to reflect the task. For example, Funding Program Manager Approval.
6. Press Tab to autofill a Unique Name.
7. Select a Due Date. For example, **Funding Request: Application Date plus 7 days** requires Aileen to review this request 7 days after a user has submitted their application.
8. Optionally, select Protected Component.
9. Select a Status for the task.
10. Select a Priority.
11. Optionally, add additional information to the Comments field.
12. Click **Save**.![Configure approval task](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_add_workflow_actions_2.png)

## Activate the Approval Process

When you are ready to activate the approval process, click Activate. There can only be one active version of each approval process at a time. If you need to change anything in the approval process in the future, it must be deactivated.

![Activate approval process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_activate_approval_process.png)