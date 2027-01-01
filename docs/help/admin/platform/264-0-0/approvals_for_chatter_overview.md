---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfa3a53b956b2a6a51f2c5f8f7d48eb1e9ae82eb16dfc9917e05118cc4537c04
title: Where Do Approval Request Posts for Classic Approval Processes Appear?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_for_chatter_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_for_chatter_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ba1ae7fb2572708b83146071d9dece723ea5cdca6f2e21d74932f4de27dbdc
description: When your org has Approvals in Chatter enabled, approval request posts appear in various Chatter feeds. To see the approval request post, you must have access to the approval record.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Where Do Approval Request Posts for Classic Approval Processes Appear?

When your org has Approvals in Chatter enabled, approval request posts appear in various Chatter feeds. To see the approval request post, you must have access to the approval record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_for_chatter_overview__d5001e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

Approval request posts show up in these feeds.

- Chatter feed of the assigned approver
- Submitter’s profile
- Chatter feed of the submitter if the submitter is following the approval request record
- Chatter feed of the approval request record
- Chatter feed of anyone following the approval request record
- Object-specific filter on the Chatter feed of anyone following the approval record
- Company filter of every user with access to the approval record

#### See Also

- [What Happens When You Opt Out of Chatter Approval Requests from Classic Approval Processes?](https://help.salesforce.com/s/articleView?id=platform.collab_approval_requests_optedout.htm&release=264.0.0&type=5 "By default, when your org has Approvals in Chatter enabled, you receive approval request notifications by email and Chatter. Here’s what happens when you opt out of the Chatter posts.")
- [Considerations for Classic Approval Processes in Chatter](https://help.salesforce.com/s/articleView?id=platform.approvals_for_chatter_considerations.htm&release=264.0.0&type=5 "Find out more about Approvals in Chatter, before you enable it.")
- [Let Users Respond to Classic Approval Process Requests from Chatter](https://help.salesforce.com/s/articleView?id=platform.approvals_chatter.htm&release=264.0.0&type=5 "If your users don’t need in-depth information to decide how to respond to an approval request, enable Approvals in Chatter. That way, they don’t have to leave their feed to continue with their day-to-day tasks.")