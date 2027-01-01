---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec01fde33395578d7a18026ee14e755d4216d6372e9dfb320a11cd4376e9378
title: Considerations for Classic Approval Processes in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_for_slack_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a81a34c1aace05089a116f2c04ecc9e5d9ce29e756a56c6f4963187f604964eb
description: Find out more about Approvals in Slack, before you enable it.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Classic Approval Processes in Slack

Find out more about Approvals in Slack, before you enable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_for_slack_considerations__d5503e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

Users must have the Salesforce Digital HQ app in Slack. When you enable Approvals in Slack in your org, it’s turned on for all users. Before you use Approvals in Slack, make sure you understand the limitations.

- You can connect the Salesforce Digital HQ app to only one Salesforce org.
- The only available actions are Approve and Reject.
- The Show More link doesn’t work for Salesforce Classic users.
- If the approver has to manually select the next approver, they must log in to the full Salesforce site to complete the approval request.
- Users can respond only to approval requests without comments.
- Up to four fields only of an approval request can appear in a Slack notification.