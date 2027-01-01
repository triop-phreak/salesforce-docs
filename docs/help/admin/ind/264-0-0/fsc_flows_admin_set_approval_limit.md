---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a502a46b7855e3dab339eb9f697b57c669c3e588b9abef8a6f35b91da62ddc9c
title: Set an Approval Limit for Disputed Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_set_approval_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_set_approval_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb269f7b3396401c8a9627ba1cb520b97230912e9b1e6b22b4f7556818148745
description: For disputed transactions, you can set an approval limit for service reps. If a disputed transaction amount is within the approval limit, the Dispute Transactions flow marks the resulting case as Closed. Otherwise, the case status is marked as New.
products:
  - Financial Services
release: "264"
---
# Set an Approval Limit for Disputed Transactions

For disputed transactions, you can set an approval limit for service reps. If a disputed transaction amount is within the approval limit, the Dispute Transactions flow marks the resulting case as Closed. Otherwise, the case status is marked as New.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. In the list of custom metadata types, next to Transaction Dispute Approval Limit, click **Manage Records**.
3. Click **New**.
4. Enter a label for the approval limit.
5. In the Agent Approval Limit field, enter the approval limit amount.
6. Save your changes.