---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d3806ebbddd98f3c49b167cc85932c7c6b790d03fecb64924fae4cf4c9a0fc
title: Create a Work Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4dd55f81d7909efe5a6b9e4fc9282ecebbbbbab4f322db7e68d343ba3835126
description: All work begins with a work item. A work item captures a logical unit of work, such as a user story, task, or bug. Work items are organized by project and belong to the project where you created them.
products:
  - Salesforce Platform
release: "264"
---
# Create a Work Item

All work begins with a work item. A work item captures a logical unit of work, such as a user story, task, or bug. Work items are organized by project and belong to the project where you created them.

Information in a work item includes:

- **ID**: An automatically generated unique identifier that has a WI- prefix (for example, WI-12345). The ID helps DevOps Center users differentiate between similar-sounding work items. It’s also used in the project repository to identify the feature branch where changes for this work item are stored.
- **Subject**: Required. A brief description of the task to be tracked.
- **Description**: A more detailed description of the task to be tracked. If the work item is a bug, include an example of the problem to be solved. If the work item is a user story, include a hypothetical description of how the new functionality would benefit users.
    
    It’s a good idea to include acceptance criteria that identifies what the successful completion of this work would look like. Make sure the person assigned this work item knows what’s required or you could lose time to iterations that could have been avoided.
- **Assigned To**: DevOps Center user currently responsible for the completion of the task or objective tracked by this work item.

A team or release manager can create work items as needed to capture the complete scope of the project.

1. From Work Items, click **New Work Item**.
2. Enter a descriptive subject.
3. Use the Description field to provide information about the scope of work, acceptance criteria, and so on.
4. (Optional) Assign the work item to a team member.
5. Click **Save**.
    
    The work item is displayed in the Work Items list.
6. Repeat this procedure to track and assign project work. All DevOps Center users can create additional work items as the project progresses.

When a team member is ready to begin work on a work item, they choose how they’re going to perform the work:

- Develop and commit changes using a connected development environment (developer sandbox or scratch org)
- Develop and commit changes to a work item feature branch outside of DevOps Center (using their favorite IDE or other development tools)

- **[Work in a Connected Dev Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_connected_environment.htm&release=264.0.0&type=5)**  
    When you choose to work in a connected development environment, you perform much of your development and configuration tasks directly in a Developer or Developer Pro sandbox with source tracking enabled. We also support scratch orgs, which have source tracking enabled by default.
- **[Work Outside of DevOps Center (Managed Package)](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_work_unconnected.htm&release=264.0.0&type=5)**  
    After a work item is created, you can choose to do your development work entirely outside DevOps Center (without connecting to a development environment). After changes are merged in the source control system, the promotion is completed in DevOps Center or by using Salesforce CLI.