---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a323c1846c0366d5c09917d23559bb69f7b7f28d4e60e5ec7cc5f8b5bababd2
title: Content Builder Approvals Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_approvals_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_approvals_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e7175cec02a70927191697a64fb6d324773710950d20d7da2de8c97e5d6e4d5
description: Review permission names and descriptions for use with Approvals in Content Builder. A Marketing Cloud Engagement admin can assign permissions to users.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Content Builder Approvals Permissions

Review permission names and descriptions for use with Approvals in Content Builder. A Marketing Cloud Engagement admin can assign permissions to users.

  
| Permission | Description | API (if available) |
| --- | --- | --- |
| **Workflow Teams** | — | ‘WorkflowTeam' |
| Create, edit, copy | Create or copy new review teams or edit existing teams | WorkflowTeam.CREATEEDITANDCOPY |
| Delete | Delete a team | WorkflowTeam.DELETE |
| Add/Remove users | Assign users from current business unit to review team | WorkflowTeam.ADDREMOVEUSERS |
| View | View teams | WorkflowTeam.VIEW |
| **Approvals > Comments** | — | ‘ApprovalComment' |
| Edit comments | Edit comments made by other users | ApprovalComment.UPDATEOTHERS |
| Delete comments | Delete comments made by other users | ApprovalComment.DELETEOTHERS |
| Delete threads | Delete a thread of comments | ApprovalComment.DELETEMULTIPLE |
| View comments | User can create, edit, and delete their comments unless the comments are denied. | ApprovalComment.VIEW |
| **Approvals > Approval Items** | — | ‘ApprovalItem' |
| Create and edit | Initiate approvals and edit existing approvals | ApprovalItem.CREATEANDEDIT |
| Delete | Delete workflow and approvals; doesn't delete email | ApprovalItem.DELETE |
| View | View approval items | ApprovalItem.VIEW |
| **Workflow Role Instance** | — | — |
| View | — | — |
| Create | — | — |
| Delete | — | — |
| **Email > Subscriber > List** | — | — |
| View | — | — |
| Approve and Decline | — | — |
| Bypass Approval | — | — |
| **General** | — | — |
| Create and edit workflow definitions | — | — |
| Enable Approvals for Any Channel | — | — |
| View Workflow Definitions | — | — |
| Delete Workflow Definitions | — | — |