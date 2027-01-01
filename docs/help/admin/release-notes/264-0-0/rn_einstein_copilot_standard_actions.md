---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74d8f3327f2dd5f2ba3e07fce0149d24ea20783a982c492d12b2cb7730acb09d
title: New and Changed Standard Agent Actions and Subagents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_copilot_standard_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_copilot_standard_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e60306959b38fd3b15d0ad531ad2b3334612d6b38408a5213086224f1e1f419
description: Quickly add powerful functionality to an agent with new and changed standard agent actions and subagents.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Standard Agent Actions and Subagents

Quickly add powerful functionality to an agent with new and changed standard agent actions and subagents.

Availability of standard agent actions, subagents, and related prompt templates or flows can vary by edition and license.

## November ’26

New Subagent: Account-Based and Market-Based Buyer Groups

Create and manage account-based buyer groups and international markets by checking org readiness, drafting configurations, creating markets and buyer groups, and updating buyer group access, pricing, promotions, and memberships. See [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US).

New Subagent: Commerce Data Cloud Segments-Based Buyer Groups

Create and manage Data Cloud segment-based buyer groups by finding records, selecting predefined segment templates, drafting buyer group configurations, creating Data Cloud segments, and reviewing or updating buyer group memberships, entitlements, pricing, and promotions. See [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US).

New Subagent: Commerce Promotions

Create, configure, and activate Commerce promotions by identifying relevant records and objects, using promotion templates, creating coupons, attaching promotions to campaigns, publishing drafts, and recommending win-back offers for at-risk B2B accounts. See [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US).

New Subagent: Open Catalog Audit

Locate catalog records and access the Catalog Audit Workspace to review and approve suggested improvements to product descriptions, imagery, and SEO. See [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US).

New Subagent: Commerce Search Merchandising

Handles automated and prompt-driven merchandising rule maangement, including Boost and Bury scoring, and category product pinning. See [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US).

## October ’26

New Subagent Action: [Get Recommended Email Templates](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_recommended_dm_email_templates.htm&language=en_US)

Recommends approved email templates—ranked by relevance—for a lead, contact, or person account based on their engagement history.

New Subagent: [Hierarchy Definitions](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_hierarchy_definitions.htm&language=en_US)

Look up your marketing planning hierarchy to select the right group and level for your marketing program.

New Subagent: [Program Hierarchy](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_program_hierarchy.htm&language=en_US)

Build hierarchical marketing programs that cascade from company strategy down through various planning levels.

New Subagent: [Goal Hierarchy](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_agent_subagent_goal_hierarchy.htm&language=en_US)

Create financial and non-financial goals for marketing programs to track metrics such as pipeline, leads, and clicks.

Removed Agent Template:

The Experience Builder Agent (Beta) is no longer available to create agents. The associated subagents, Experience Builder: Content Creation and Experience Builder: Fallback Subagent, have been removed from the asset library. If you created an Experience Builder Agent during the beta, you can no longer use it. See [Experience Builder Agent (Beta) Is Discontinued](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_eb_agent_beta_discontinued.htm&release=264.0.0&type=5 "The Experience Builder Agent, previously announced as a beta feature for enhanced LWR sites, is discontinued as of Winter ’27. If you created an Experience Builder Agent during the beta, you can no longer use it. If you didn’t turn on this feature during the beta, you can no longer enable it.")

## September ’26

New Agent: [Approval Agent](https://help.salesforce.com/s/articleView?id=ind.rev_agent_approval_agent.htm&type=5&language=en_US)

The Approval Agent helps sales reps and reviewers manage approval workflows with the ability to submit and recall approvals, track pending requests, manage records, retrieve work items, and generate AI-assisted summaries and comments to accelerate approval decisions.

New Subagent: [Approval Management](https://help.salesforce.com/s/articleView?id=rev_agent_topic_approval_management.htm&language=en_US)

The Approval Management subagent helps sales reps and reviewers to manage approval work items and submissions by summarizing, approving, rejecting, or recalling requests, with optional comments.

This topic includes this new actions.

- [Recall Approval Submission](https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_recall_approval_submission.htm&language=en_US): The Recall Approval Submission recalls a submitted approval request before a final decision. It cancels in-progress approvals that are no longer needed or were submitted in error, with optional recall comments and a success indicator confirming completion.

New Subagent: [Search Approval Records](https://help.salesforce.com/s/articleView?id=rev_agent_topic_search_approval_records.htm&language=en_US)

The Search Approval Records subagent helps sales reps and reviewers filter and list approval work item or approval submission records based on related record type, date ranges, status, and assignee context.

New Subagent: [Summarize Multiple Approval Work Items](https://help.salesforce.com/s/articleView?id=rev_agent_topic_summarize_multiple_approval_work_items.htm&language=en_US)

The Summarize Multiple Approval Work Items subagent helps sales reps and reviewers filter Approval Work Item records and summarize them in aggregate, providing per-record details so reviewers can quickly understand the context of each approval.