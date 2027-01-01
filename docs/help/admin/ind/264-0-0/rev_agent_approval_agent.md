---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f383f86a7454b9bcff5609ce9ec1ae29ee49455a7b50ba7b914b38dbdae6264d
title: Agentforce for Advanced Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_approval_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_approval_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa2eac55db7a7e94467a039aefc001f1114aa56570da2f1ac56ca793b237991e
description: The Approval Agent brings the full approval lifecycle into the conversation. Sales reps and reviewers can submit records, track pending work, generate summaries and comments, and take action on approvals, all from Salesforce or Slack. When a decision is made, the agent syncs the outcome to the underlying approval record and confirms the action in the conversation.
products:
  - Revenue Cloud
release: "264"
---
# Agentforce for Advanced Approval

The Approval Agent brings the full approval lifecycle into the conversation. Sales reps and reviewers can submit records, track pending work, generate summaries and comments, and take action on approvals, all from Salesforce or Slack. When a decision is made, the agent syncs the outcome to the underlying approval record and confirms the action in the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before you begin, [set up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&type=5&language=en_US) and [connect the agent to slack](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_slack.htm&type=5&language=en_US).

When sales reps, reviewers, and approval admins need to submit, review, or manage approval requests, Approval Agent gives them a conversational way to complete approval tasks without navigating multiple records or systems. Users can build custom topics to submit records for approval, track pending submissions, retrieve approval work items, generate AI-powered summaries and comments, and take action on decisions directly from Salesforce or Slack.

Approval Agent follows the approval workflows, routing rules, and approvers configured by your Salesforce admin. When a reviewer makes a decision, the agent syncs the outcome to the underlying approval record and confirms the action in the conversation.

Approval Agent is designed for users who participate in the approval lifecycle, such as:

- Sales reps who submit quotes and other records for approval and need to track or resubmit requests.
- Reviewers who need to retrieve approval work items, understand requests, and make approval decisions.

Use Approval Agent to:

- Give sales reps instant visibility across entities like Quotes, Cases, and other objects to quickly identify pending reviews and pinpoint exactly where each approval stands.
- Reduce context switching by letting users track, review, and manage approvals in the same conversation.
- Accelerate review cycles with AI-generated summaries and suggested approval comments.
- Keep approvals aligned with changing information by recalling and updating.

Approval Agent runs within your Salesforce org and uses your existing approval workflows, approvers, and routing rules. Reviewers can retrieve and review multiple work items and get AI-generated summaries with key record details and context. For quote approvals, they can also review quote line items before making a decision. The agent provides approve or reject actions and can suggest comments that reviewers can accept, edit, or replace. Decisions are synced to the underlying approval record and confirmed in the conversation.

- **[Subagent: Approval Management](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_approval_management.htm&release=264.0.0&type=5)**  
    Manage approval work items and submissions by summarizing, approving, rejecting, or recalling requests, with optional comments.
- **[Subagent: Search Approval Record](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_search_approval_records.htm&release=264.0.0&type=5)**  
    Filter and list approval work item or approval submission records based on related record type, date ranges, status, and assignee context.
- **[Subagent: Summarize Multiple Approval Work Items](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_summarize_multiple_approval_work_items.htm&release=264.0.0&type=5)**  
    Filter approval work item records and summarize them in aggregate, providing per-record details so reviewers can quickly understand the context of each approval.