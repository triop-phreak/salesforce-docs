---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f9e7d6b3bab19d05863521dcd28b011a6bce496cfad584b05fe4795c5180157
title: Create and Assign Project Work Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_team_members_assign_work_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_team_members_assign_work_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cfb64687f4dd1b1a80ce8d67cba27347755100f0b1d0d860410f3c340823b79
description: Create work items so that when your team members open DevOps Center for the first time, project work is already identified and assigned to them.
products:
  - Salesforce Platform
release: "264"
---
# Create and Assign Project Work Items

Create work items so that when your team members open DevOps Center for the first time, project work is already identified and assigned to them.

Before you can create and assign work items, you must create and active your project pipeline.

In DevOps Center, a team uses work items to track the progress of changes created to achieve a specific objective, such as enabling a user story or addressing a bug. Work items help a team manage a release by making it easier to identify the status and manage the progress of related changes.

Work items are automatically numbered, typically in a sequential manner as they are created. However, in some cases, work item numbers aren’t consecutive. Record numbers can skip when multiple operations are running concurrently. Initially, DevOps Center uses a 6-digit auto-number format for work items, but can expand to 7 digits and beyond as required.

1. From the Projects page, click the name of the project for which you’re creating work items.
2. From the Work Items tab, click **New Work Item**.
3. Specify the objective or the problem to be addressed in the Subject field.
4. Use the Description field to provide additional information, including details about the changes and acceptance criteria.
    
    We use the first 255 characters of the description to help identify changes for this work item in the source control repository.
5. (Optional) Assign the work item to a team member.
    
    ![New Work Item dialog with completed information. Subject is “Create custom fields for Position and Candidate objects.” Description includes “Create fields to track data regarding positions.” The work item is assigned to Emma Coder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/work-item-create.png)
6. Click **Save**.
    
    The work item is displayed in the Work Items tab.
7. Repeat this procedure as needed to track and assign project work.
    
    Both you and your team members can create additional work items as the project progresses.

Now that you’ve set up a DevOps Center, it’s time to announce that DevOps Center is ready to use. See [Manage and Release Changes Easily and Collaboratively with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5&language=en_US) in Salesforce Help to get started.

#### See Also

- [_Salesforce Help_: Basic Development Workflow](https://help.salesforce.com/s/articleView?id=platform.devops_center_get_started.htm&type=5&language=en_US)
- [_Salesforce Help_: Open a Work Item](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_open.htm&type=5&language=en_US)