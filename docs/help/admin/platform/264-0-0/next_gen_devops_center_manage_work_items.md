---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06490090fc872f78d420749200fcab2c75b5c9897cbeaf2f2c102d78e6efce20
title: Manage Work Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_manage_work_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_manage_work_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff099f7324920349aad35ea5c625d6e9301cace9d8c19de62abcd621e2973474
description: Use work items to track the progress of changes created for a specific task, such as a user story, feature, or issue. Tracking releases through work items makes it easier to monitor progress and identify concerns.
products:
  - Salesforce Platform
release: "264"
---
# Manage Work Items

Use work items to track the progress of changes created for a specific task, such as a user story, feature, or issue. Tracking releases through work items makes it easier to monitor progress and identify concerns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Review the work item management best practices to learn about recommendations and suggested best practices to manage your work items effectively.

## Create a Work Item

All work begins with a work item. A work item captures a logical unit of work, such as a user story, task, or issue. A work item includes:

- ID: A unique, auto-generated identifier with a WI-prefix. For example, WI-012345. The ID helps users differentiate work items and identifies the related feature branch in the project repository.
- Subject: A required, brief summary of the task.
- Description: Detailed information about the task. For issues, include reproduction steps. For user stories, include benefits and acceptance criteria.
- Assigned To: The user responsible for completing the work item.

Your team creates work items as needed to capture the complete scope of the project. For steps, see [Create and Assign Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_assign_work_items.htm&release=264.0.0&type=5 "Use work items to track the progress of changes related to specific objectives, such as user stories or issue fixes. Work items help teams manage changes and releases by providing visibility into the status and progress of changes.").

You can also create work items directly in your development environment from DX Inspector.

## Open a Work Item

When you open a project for the first time, it may contain several work items that your team created. You and other team members can create other work items as the project progresses.

From the **Projects** tab, select your project to open the All Work Items page. If you know the work item ID, go to the **Work Item** tab, search for the work item ID, and open it.

If a work item doesn't have an associated development environment yet, Lifecycle Center associates the DX Inspector environment and creates a branch when you commit for the first time. Alternatively, use external IDEs or other development tools to work outside Lifecycle Center.

Lifecycle Center also creates a branch when the work item moves to the In Progress status. You can add or change a development environment from the **Pipelines** tab.

![An open work item in Lifecycle Center showing the work item ID, subject, status, assigned user, and related pipeline stage.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_work_item.png)

## View Work Items

Lifecycle Center provides these ways to view the work items associated with a pipeline. Switch between views by using the toggle on the Work Items tab.

- **List view:** Displays work items as rows in a table so you can easily scan details across multiple items at once.
- **Kanban view:** Displays work items as cards in columns that represent pipeline stages, such as **New**, **In Progress**, **In Review**, and **Ready to Promote**. Use this view to get a visual overview of where work items stand.

## Modify Work Item Details

Keep work items up to date. For example, if you identify a new acceptance criteria, edit the work item to make sure that the assignee knows of the change. If you're ready to start on a work item, assign it to yourself, which lets other team members know you've picked it up.

From the **Work Items** tab, find the required work item and click the work item ID. To edit details, use the **Details** tab, then click the ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/DevOps_Testing_Edit_Icon.png) edit icon to update the Subject, Description, or Assigned To fields.

![Work item details with the edit icon highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/devops_center_wi_edit.png)

- **[Work Outside the Lifecycle Center UI](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_outside_ui.htm&release=264.0.0&type=5)**  
    Use your preferred local development tools to work on Lifecycle Center work items and commit changes directly to source control. After merging your changes, complete the promotion in Lifecycle Center.
- **[Work Item Lifecycle and Status](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_statuses.htm&release=264.0.0&type=5)**  
    A work item includes a status and progress indicator so your team can quickly understand where work stands in the release cycle. Work items move through these statuses: New, In Progress, In Review, Ready to Promote, Promoted, and Closed.
- **[Change Work Item Status to Never](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_never.htm&release=264.0.0&type=5)**  
    Use the Never status when plans change, when you need to start over, or when a change conflicts with another work item’s promotion.