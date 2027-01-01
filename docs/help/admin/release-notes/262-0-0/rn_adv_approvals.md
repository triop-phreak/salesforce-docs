---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65d6164b85e6e0d9d62e5d628782dec8f7d5fe7391bdd1336acd257196bd6590
title: Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_adv_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2ac63ffa14f3a19acccf29269f76e06df0a9242da5601f4af4a8782f9809e54
description: Improve approval workflows with Slack. Preview the dependency between approval steps for a submission. Invoke actions, such as Recall and Reassign Approval Work Item, by using Apex and autolaunched flows.
products:
  - Cross Cloud
release: "262"
---
# Advanced Approvals

Improve approval workflows with Slack. Preview the dependency between approval steps for a submission. Invoke actions, such as Recall and Reassign Approval Work Item, by using Apex and autolaunched flows.

- **[Keep Approvals Moving in Slack](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_slack_approvals.htm&release=262.0.0&type=5)**  
    Bring your approval workflows into Slack. Reviewers can approve or reject requests and add comments directly in Slack, and submitters receive real-time notifications when requests are submitted and reviewed. The Approval Trace component on the related record monitors the Slack actions, giving teams a clear view of work item status and history.
- **[Preview Approval Step Dependencies for Your Submission](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_preview_step_dependencies.htm&release=262.0.0&type=5)**  
    Show users the dependencies between approval steps. The preview window organizes the work items by their sequence order. This visibility also helps users estimate the approval timeline.
- **[Customize and Automate Approval Actions with Flow and Apex](https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_customise_approval_actions_in_flows_and_apex.htm&release=262.0.0&type=5)**  
    Bring more flexibility to your approvals by using invocable actions from autolaunched flows and Apex. For example, create an autolaunched flow to review approval work items, or use Apex triggers to cancel pending approvals when a related record is updated.
- **[Changed Connect REST API in Advanced Approvals](https://help.salesforce.com/s/articleView?id=release-notes.rn_advanced_approvals_changed_connect_rest_apis.htm&release=262.0.0&type=5)**  
    Use the enhanced Preview Approval API to gain visibility into your business processes by previewing stage information and assignee details. Manage complex, multi-step approvals and task assignments.