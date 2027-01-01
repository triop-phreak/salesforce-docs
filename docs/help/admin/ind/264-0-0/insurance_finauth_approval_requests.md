---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb1f5211b48a7a1ae56b19cc9d0b623288d94774c6366039f564825f234d0435
title: Approve or Reject Payment Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_approval_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_approval_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9a41d001612f196cf4c4f6fe09f942fb74db3a9e632e027e4448696fc498c0e
description: When claims adjusters process more complex and expensive claims, users authorized to approve larger amounts receive notifications of pending requests. The managers and supervisors with greater financial authority link directly to claim details and approve or reject financial transactions.
products:
  - Insurance
release: "264"
---
# Approve or Reject Payment Authorization Requests

When claims adjusters process more complex and expensive claims, users authorized to approve larger amounts receive notifications of pending requests. The managers and supervisors with greater financial authority link directly to claim details and approve or reject financial transactions.

Depending on their preferences, approvers receive an in-app or email notification.

![Notification of request for approval for a claim](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/notification_approvalreq.png)

From the approval request, the approver clicks the claim link to review details, and then approves or rejects the request. Workflows within Salesforce approval processes ensure approvers don't exceed their own maximum thresholds when they approve financial transactions. These workflows launch when an approver attempts to update a claim's financial authority status to Authority Approved.

The approver can also reassign the request to another supervisor or manager if the amount is too large for them to approve.

![Pending approval request for a claim](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/approvalreqs_claim3.png)

## See Also

- [Create Approval Processes for Financial Authorization Workflows](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_approval_processes.htm&release=264.0.0&type=5 "Create an approval process that routes payment authorization requests to the appropriate manager or supervisor.")
- [Respond to an Approval Request](https://help.salesforce.com/s/articleview?id=platform.approvals_processing_approval_requests_parent.htm&type=5)