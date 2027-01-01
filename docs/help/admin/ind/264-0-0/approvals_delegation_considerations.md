---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2efd26d574dc7ef80febc1e2422ae33aa915ff2e806bc42b09cde710c48d36c
title: Considerations for Advanced Approval Delegations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_delegation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_delegation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f91d48fc54009a0d1c123def039b8bd0558d20698eb1548b5cdaf3ca47623b1
description: Keep these considerations in mind when working with approval delegation.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Advanced Approval Delegations

Keep these considerations in mind when working with approval delegation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

- A delegate user must be active. Inactive users can't be set as delegate users.
- When delegating to a queue or group, the queue or group must have at least 1 member.
- A reviewer can't delegate to themselves.
- Delegates receive email notifications when approval work items are assigned or reassigned. Slack notifications aren't sent to delegates.
- Approval Delegation records can't be deleted. To end a delegation early, update the end date.
- Delegations for the same approver can't overlap in date ranges.