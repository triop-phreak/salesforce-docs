---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 158ae08026ee973f53d97ac38bdd7da4f1a1789a1143b04ac352d2e4db13c3be
title: Advanced Approval Delegation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_approval_delegation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_approval_delegation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6c0bc7ccdc6cf389cfee80727f68b8c92213d2363c54d9bba36aa10f5021f0e
description: When a reviewer is unavailable, approval work items can stall a workflow. With Advanced Approval Delegation, reviewers redirect their approval responsibilities to another user, group, or queue for a set period or indefinitely. During an active delegation, delegates receive email notifications and review and act on approval work items on behalf of the original reviewer.
products:
  - Revenue Cloud
release: "264"
---
# Advanced Approval Delegation

When a reviewer is unavailable, approval work items can stall a workflow. With Advanced Approval Delegation, reviewers redirect their approval responsibilities to another user, group, or queue for a set period or indefinitely. During an active delegation, delegates receive email notifications and review and act on approval work items on behalf of the original reviewer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

With Advanced Approval Delegation, reviewers can hand off their approval responsibilities to another user, group, or queue for a set period or indefinitely.

During a delegation, ownership of approval work items stays with the original reviewer, even though the delegate can review items submitted before the delegation began. These examples show how delegation affects approval work item visibility and assignment.

## Example: Review Approvals Submitted Before a Delegation Starts

When you submit a quote for approval on January 1 and the delegation period starts on January 2, the delegate can review the previously submitted quote starting January 2. Delegation applies to existing approval work items, not just ones created after the delegation begins.

## Example: Approval Work Item Assignment During an Active Delegation

Approval work items created during an active delegation period remain assigned to the original reviewer. Delegates can view and review these items during the delegation period, but ownership doesn't change.

## Find and Manage Delegation Records

To find and manage delegation records, use these list views on the Approval Delegation object.

- Approval Delegations from Me: Shows delegations that you set up.
- Approval Delegations for Me: Shows delegations where you're the designated delegate.
- All Approval Delegations: Shows all delegation records in the org.

To view approval work items assigned to you as a delegate, use the Delegated Approval Work Items list view on the Approval Work Item object.

- **[Turn On Advanced Approval Delegation](https://help.salesforce.com/s/articleView?id=ind.approvals_turn_on_delegation.htm&release=264.0.0&type=5)**  
    Give reviewers the ability to delegate their approval responsibilities to another user, group, or queue for a set period or indefinitely.
- **[Create Approval Delegation Records](https://help.salesforce.com/s/articleView?id=ind.approvals_create_delegation_records.htm&release=264.0.0&type=5)**  
    Set up approval coverage by specifying who handles your approval responsibilities and for how long.