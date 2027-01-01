---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 586530de006ea6b6fad73c8560b0dcc58e87d61b3ae926b7ed89fb235a1eb877
title: Classic Approval Process History Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_approval_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_approval_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ede7b0c6b63886c08660129c0f7bffa4e3a6bc1b65c0ed44d5c6dd260fd26c8
description: To track where a record is in a classic approval process, view its Approval History related list.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Classic Approval Process History Status

To track where a record is in a classic approval process, view its Approval History related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

 
| Status | Definition |
| --- | --- |
| Submitted | The record has been submitted for approval. |
| Pending | The record has been submitted for approval and is awaiting approval or rejection. |
| Approved | The record has been approved. |
| Rejected | The record has been rejected. |
| Reassigned | The record has been submitted for approval but assigned to a different approver. |
| Recalled | The record was submitted for approval but recalled from the classic approval process. |

#### See Also

- [Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&release=264.0.0&type=5 "It’s likely that you’re familiar with process automation in the form of workflow rules. Approval processes take automation one step further, letting you specify a sequence of steps that are required to approve a record.")
- [Submit a Record for Approval Using a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_users_submit.htm&release=264.0.0&type=5 "Depending on your org’s customizations, you can submit a record for approval directly from that record.")
- [Respond to an Approval Request from a Classic Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_processing_approval_requests_parent.htm&release=264.0.0&type=5 "When you receive an approval request, respond to it by approving, rejecting, or reassigning it. Depending on which Salesforce experience you’re using, you have different options. Approval request comments are limited to 4,000 characters. In Chinese, Japanese, or Korean, the limit is 1,333 characters.")
- [Approval Requests from Classic Approval Processes for Users](https://help.salesforce.com/s/articleView?id=platform.approvals_users.htm&release=264.0.0&type=5 "Your admin can set up classic approval processes that let you and other users submit records for approval, which results in approval requests.")