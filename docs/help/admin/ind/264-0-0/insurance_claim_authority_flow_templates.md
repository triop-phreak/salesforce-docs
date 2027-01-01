---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6197592f14a2e774ab4e1ccabc111809a75b55f183b13f02a1778dd683a8ade0
title: Financial Authority Flow Templates for Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_authority_flow_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_authority_flow_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d67e62b3403e4a8b27887bd7d8326af6618b25ab64143cd82b53f5aeba4bda6
description: Review the purpose and state of the six flow templates that route claim payments for financial authority approval.
products:
  - Insurance
release: "264"
---
# Financial Authority Flow Templates for Claims

Review the purpose and state of the six flow templates that route claim payments for financial authority approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

| Template | Purpose | State |
| --- | --- | --- |
| Claims: Process Financial Authority Approval Requests | Runs when a claim coverage payment detail changes to Pending Authority. Finds the manager, requests approval, verifies the approver's authority, and sets the status to Authority Approved or Authority Denied. | Inactive |
| Claims: Get Manager to Route Financial Authority Request | Finds the manager of the payer or the current approver. Takes an orchestration instance ID and the ID of the user who initiated the payment. Returns the manager's ID and username. | Active |
| Claims: Check Financial Authority | Checks whether the current approver has authority to pay the adjusted amount. Takes a payment detail ID. Returns whether the approver has financial authority and whether a financial authority record is defined. The check only evaluates authority. It doesn't pay or change the payment. | Active |
| Claims: Update Payment Status to Authority Approved | Sets the payment status to Authority Approved. Takes a payment detail ID. Returns whether the update succeeded. | Active |
| Claims: Update Payment Status to Authority Denied | Sets the payment status to Authority Denied. Takes a payment detail ID. Returns whether the update succeeded. | Active |
| Claims: Notify User | Sends a custom notification. Takes a recipient user ID, a title, a body, and a target record ID. Returns whether the notification was sent. | Active |

## Notifications

The approval flow sends two notifications. An approver whose financial authority is undefined receives a notification that the request is routed to their manager. The payment submitter receives a notification when no manager is found to review the request. Both notifications tell the user to contact their Salesforce admin.