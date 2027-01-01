---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8383fbd3bfcdcf373098791dbb56affe087b4fe856ab50024638370b289292e0
title: Create a Case Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_create_case_plan_case_plan_wiz.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_create_case_plan_case_plan_wiz.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1df44ac196c650b8907589cba593b984d13300e2a3651c55e6e794a0147422
description: Case Plans are roadmaps developed by case managers and their clients to help clients achieve their goals.
products:
  - Nonprofit
release: "264"
---
# Create a Case Plan

Case Plans are roadmaps developed by case managers and their clients to help clients achieve their goals.

Case Plans include:

- Goals: An outcome that the client is working toward. For example, develop financial literacy skills.
- Action Item: Specific tasks for a client to complete while working toward a goal. For example, pass a basic financial literacy course or open a bank account.

Create a Case Plan from a Contact record, or from another object if your admin has added[Customize New Case Plans](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_service_deliveries_to_fit_your_data_tracking_needs.htm&release=264.0.0&type=5 "Create a Case Plan from any object using the New Case Plan button. The button already appears on Contacts, and you can add it to any other object."). If you create a Case Plan from a Contact, Intake, or Program Engagement, the Contact automatically populates; for all other objects, just fill in the Contact.

If your Contact has a Program Engagement, you can select a Program when you create a Case Plan. Similarly, if the Program that you select has affiliated Goals and Action Items, you can select those too. If not, add Goals and Action Items after you create your Case Plan. And to provide some guidance about which Goals and Action Items to choose when creating a Case Plan, Programs and Goal Templates may also include Case Plan Instructions.

- **[Create a Case Plan](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_case_plan_case_plan_wiz.htm&release=264.0.0&type=5)**  
    Create a case plan from a Contact, or other objects where your admin has added the New Case Plan button.
- **[Add Goals and Action Items](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_case_plan_case_plan_wiz.htm&release=264.0.0&type=5)**  
    Add custom goals and action items to goal templates.
- **[Delete Goals and Case Plans](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_case_plan_case_plan_wiz.htm&release=264.0.0&type=5)**  
    You can delete a Goal from a Case Plan, but doing so also deletes related Action items. You can't delete Goals or Action Items that are marked as Required.

## Create a Case Plan

Create a case plan from a Contact, or other objects where your admin has added the New Case Plan button.

1. Navigate to a Contact or other object record.
2. Click **New Case Plan**. If you're on a Contact, click the **Case Plans** tab first.
3. Enter a Case Plan Name and optional Description. If you're creating a Case Plan from a Contact, Intake, or Program Engagement, the Contact auto-populates; from any other object, select a Contact. Click **Next**.
4. Select a Program, then click **Next**. The Contact needs to have a Program Engagement for Program selections to appear.
5. If Goals are associated with the Program you selected, optionally select them. You may see instructions that help you choose which Goals to select, and some Goals may be required based on the Program you selected. You can also add Goals later. Click **Next**.
6. If Action Items are associated with the Goal you selected, optionally select them. You may see instructions that help you choose which Action Items to select, and some Action Items may be required based on the Goal(s) you selected. You can also add Action Items later. Click **Next**.
7. Click **Save**.

To add Goals and Action Items to your Case Plan, click **+New Goal** or **+Add Action Items**. For details, see [Create a Case Plan](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_case_plan_case_plan_wiz.htm&release=264.0.0&type=5 "Case Plans are roadmaps developed by case managers and their clients to help clients achieve their goals.").

## Add Goals and Action Items

Add custom goals and action items to goal templates.

1. Navigate to the Case Plan.
2. Click **+New Goal**.
3. Select a Goal Template. You'll only see Goal Templates for the Programs the client is enrolled in. Or click **+Add Custom Goal** and enter the Goal Name.
4. Set the Status for the Goal.
5. Click **+Add Action Item**.
6. Select an Action Item. You'll only see Action Item Templates that are part of the related Goal. Or click **+Add Custom Action Item** and enter the Action Item Name.
7. Set the Due Date, Status, and who the Action Item is assigned to.
8. Optionally, add more Action Items.
9. Click **Save**.

## Delete Goals and Case Plans

You can delete a Goal from a Case Plan, but doing so also deletes related Action items. You can't delete Goals or Action Items that are marked as Required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note You can't delete Goals or Action Items that are marked as Required.

You can also delete Case Plans from the Case Plan related list on a Contact. Keep in mind that you'll be deleting all Case Plan data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note You may opt to keep completed or abandoned Case Plans as a record of your work with clients. Your organization's best practices should determine whether or not to delete Case Plans.