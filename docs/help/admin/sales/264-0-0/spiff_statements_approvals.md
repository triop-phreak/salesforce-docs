---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31237eb365894e4f4a6bebcf43dcaa1c6065e107223ab12d49ce25915aef0164
title: Managing Commission Statement Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507c8043321038926fc81c12712d74bf6cd2a0e2065aea5f6f6b227c8fdd39ba
description: Some states and municipalities require companies to have a rep approval process for commissionable wages. Some larger companies want to add security in addition to compliance by defining the approval route to prevent system abuse, institute controls, and reduce risk. In Salesforce Spiff, request statement approvals manually or set up an automatic process for end-of-period statement approvals.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Managing Commission Statement Approvals

Some states and municipalities require companies to have a rep approval process for commissionable wages. Some larger companies want to add security in addition to compliance by defining the approval route to prevent system abuse, institute controls, and reduce risk. In Salesforce Spiff, request statement approvals manually or set up an automatic process for end-of-period statement approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

In the Approvals table, within a statement period, send statements for approval, reset approvals, or approve statements for one or more users. Filter users with the plan or team menus. Spiff hides archived plans by default.

To view approval details for a sent statement, click **Details**. When each approval is complete, the responsible party’s name appears with a timestamp. The admin can approve for all roles.

Approvers receive a notification, depending on their notification settings, when it’s their turn to approve in the workflow.

To export statement approvals and approval history, first export the system activity log in .csv format. Then, in the exported log file, filter the Product/Feature column for history related to approvals.

- **[Set Up Statement Approval Routes](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_approvals_routes.htm&release=264.0.0&type=5)**  
    Approval routes determine who approves statements, the number of approvers, the order of approvers, approval reminders, and team lead routing. You can define multilevel approval routes with flexible approval structures for end-of-period statement approvals and document approvals. You can also set up an automatic approval process for a default approval route to reduce manual work and avoid delays.
- **[Manage Statement Approvals Manually](https://help.salesforce.com/s/articleView?id=sales.spiff_statements_approvals_manual.htm&release=264.0.0&type=5)**  
    In the Approvals table, you can send statement approval requests, review statement approval progress, and approve a statement.
- **[Comment on a Statement](https://help.salesforce.com/s/articleView?id=sales.spiff_comment_statement.htm&release=264.0.0&type=5)**  
    Add a comment and keep it with the statement approval. The comment stays in the thread after a new workflow starts.
- **[Reject a Statement Approval](https://help.salesforce.com/s/articleView?id=sales.spiff_reject_statement.htm&release=264.0.0&type=5)**  
    Stop an approval route and keep the workflow and associated comments. Rejecting a statement requires a comment before you send the statement again.

#### See Also

- [Notifications in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_notifications.htm&release=264.0.0&type=5 "Collaboration and transparency are essential for every successful sales team. Salesforce Spiff supports in-app, email, and Slack notifications for comments and approvals.")
- [System Activity Log in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_log.htm&release=264.0.0&type=5 "Find version history for all your Salesforce Spiff payout rules, data filters, and variables and an audit trail for login attempts, team and user changes, plan and quota assignments, approvals, and adjustments.")