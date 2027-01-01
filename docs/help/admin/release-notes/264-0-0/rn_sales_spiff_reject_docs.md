---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e701b1f95df0c961c599d131b970f8ba6c93c724c7196394863efb954c399a91
title: Reject Statement and Document Approvals and Keep the Comments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_reject_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_reject_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcdb0f0a384846f8ae3216bfa943136d38efee3f6859f4e1e7f3e7e8b482c6bf
description: When a statement or sent document isn't ready to approve, approvers can now stop the route and record why. They can also comment without rejecting. Salesforce Spiff keeps the rejected workflow and the comment thread with that approval.
products:
  - Cross Cloud
release: "264"
---
# Reject Statement and Document Approvals and Keep the Comments

When a statement or sent document isn't ready to approve, approvers can now stop the route and record why. They can also comment without rejecting. Salesforce Spiff keeps the rejected workflow and the comment thread with that approval.

**Where:** This change applies to Salesforce Spiff.

**How:** You reject or comment with the same access that you use to approve. For statements, you start from the Admin menu, select **Approvals**, and then select the statement period and the rep. Click **Reject** or **Comment**, and enter the comment in Description. A rejection requires that comment. Send the statement for approval again to continue. Spiff starts another workflow and keeps the rejected workflow and its comments in the thread.

For documents, you start from the Documents page, select the **Approval Requests** tab, and open a request with the status **Ready to Approve**. Click **Reject**, or click the comment icon between **Reject** and **Approve**. Enter the reason in Description. Select **Rejected** to find rejected documents. Approval History and the downloaded audit trail include the rejection comment. Later comments stay in the thread. Void the document separately, and then send a new document. Spiff keeps the comments on the rejected document and doesn't copy them to the next document.

Salesforce Spiff notifies the person who sent the approval and the assigned approvers through the existing approvals notification setting.