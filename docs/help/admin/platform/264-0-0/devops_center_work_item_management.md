---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06ca5504e62923373a79be17f63c1e6a28f266aeb608c1d8d72f66cf784b7e13
title: Work Item Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 928e89644b0d889e60752494385c67f1ced0c2068ac869e80dfc8a52d225a297
description: A team uses work items to track the progress of changes created to achieve a specific objective or task. These tasks can include enabling a user story, creating a feature, or addressing a bug. Managing releases through work items makes it easier to track the progress of the overall release and identify areas of concern.
products:
  - Salesforce Platform
release: "264"
---
# Work Item Management

A team uses work items to track the progress of changes created to achieve a specific objective or task. These tasks can include enabling a user story, creating a feature, or addressing a bug. Managing releases through work items makes it easier to track the progress of the overall release and identify areas of concern.

A work item encapsulates information about an objective or task while it’s being worked on and is assigned to one individual. The work item is a historical record if questions arise about those changes. How granular you make your work items per DevOps Center project is up to you. However, if you break down your project into too many work items, it can become unwieldy and complicated to manage all the associated work items.

Work items are automatically numbered, typically in a sequential manner as they are created. However, in some cases, work item numbers aren’t consecutive. Record numbers can skip when multiple operations are running concurrently. Initially, DevOps Center uses a 6-digit auto-number format for work items, but can expand to 7 digits and beyond as required.

When a work item is reviewed and approved, you can change the status to Ready to Promote. The work item then appears in the Approved Work Items list. Now, the work item can be promoted to the first pipeline stage for testing and verification. You can have as many work items in the Approved Work Items list as you wish. However, review the guidelines regarding how many work items you can have in a pipeline stage and how many you can promote at one time. See [Promote Work Items Through Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_items_promote.htm&release=264.0.0&type=5 "You promote work items through a pipeline, which defines the sequence of stages that work items progress as they go through the release lifecycle from development to production (or some other final stage). You can have any number of pipeline stages. Your team manager built the pipeline when configuring DevOps Center.") for details.

## What Can I Do to Manage My Huge Work Items List?

In a perfect world, all the changes associated with your team’s work items move through the pipeline in a timely manner. In reality, you can have numerous work items for feature work that has been postponed or changes that you never plan to move through your pipeline. But these changes hang around and stack up in the Approved Work Items list or the Available Changes list. If you haven’t yet promoted those changes to the first pipeline stage, you have options to reduce the number of pulled changes or work items in the list.

If you have multiple work items that fall into these categories, you can set the work item status to **Never** to make these changes available to commit in another work item. Then you can create different work items to group similar changes.

- For changes you never plan to release or move through your pipeline, create a work item to use as a “vault” for storing these changes.
- For changes with a future release date, you can create a work item to act as a “parking lot” for temporarily parking those changes. You can organize your parking lot work items by grouping all changes for a specific feature or app into a work item. When your release date approaches, you can change the parking lot work item status to **Never** to make the changes available to associate with one or more work items. You can break up the development work into multiple work items to assign to different team members to update, validate, and test.

You can continue to commit more changes to the work item vault or parking lot as needed.

- **[Open a Work Item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_open.htm&release=264.0.0&type=5)**  
    When you open a project for the first time, it's likely to contain several work items that your release manager created when configuring DevOps Center. You and other team members can create additional work items as the project progresses.
- **[Modify Work Item Details](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_modify.htm&release=264.0.0&type=5)**  
    Keep work items up to date to provide full value to the team. For example, if new acceptance criteria is identified, edit the work item to ensure the assignee knows of the change. Or if you’re ready to start on an unassigned work item, assign the work item to yourself, which lets other team members know you’ve picked it up.
- **[Work Item Lifecycle and Status](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_statuses.htm&release=264.0.0&type=5)**  
    A work item includes a status and progress indicator so your team can quickly understand where work stands in the release cycle. Work items move through these statuses: New, In Progress, In Review, Ready to Promote, Promoted, and Closed.
- **[Create a Work Item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_create.htm&release=264.0.0&type=5)**  
    All work begins with a work item. A work item captures a logical unit of work, such as a user story, task, or bug. Work items are organized by project and belong to the project where you created them.

#### See Also

- [Available Changes List](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_available_changes_list.htm&release=264.0.0&type=5 "When you connect a source-tracked development environment to a work item and pull changes, DevOps Center displays a list of all files that it has identified as changed. These changes aren’t associated with the work item until you select and commit them to the source control repository. After a change is committed, it no longer appears in the Available Changes list.")
- [Change Work Item Status to Never](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_never.htm&release=264.0.0&type=5 "Use the Never status when plans change, when you need to start over, or when a change conflicts with another work item’s promotion.")