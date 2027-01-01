---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7e6dae1615c15dd0086fc633e5daf622b897e6cc2ae7a0803eb499c987181a5
title: Transaction Rollbacks Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_rollback_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_rollback_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c298d66296122a869c10728429457091f2769f9402f87b5b4de56096cd7452
description: Understand the requirements and limitations of the rollback feature to reverse the most recent transaction on an asset. Familiarizing yourself with these rules ensures data integrity and helps you determine when a transaction is eligible for reversal.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Rollbacks Considerations

Understand the requirements and limitations of the rollback feature to reverse the most recent transaction on an asset. Familiarizing yourself with these rules ensures data integrity and helps you determine when a transaction is eligible for reversal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Rollback Eligibility and Usage

Review these critical constraints and behaviors before initiating a rollback.

- Timing Restrictions: You only roll back future-dated transactions that haven’t started. If the start date occurred in the past or occurs today, the system prohibits rolling back the last transaction.
- Bundle Constraints: Rollback rules apply to child products within a bundle. If renewal or amendment of any child product has started, you can’t roll back the entire bundle transaction.
- Transaction Scope: The system doesn’t support the partial rollback of a transaction.
- Legacy Data: You can’t roll back assets created before the Salesforce Winter '26 release.
- Sequence of Actions: The rollback action always applies to the most recent or last transaction. You can perform multiple rollbacks to undo transactions sequentially. After you roll back the last transaction, you can then roll back the next most recent transaction.
- Action Restrictions: You can’t roll back a rollback transaction.
- Unsupported Transaction Types: The system doesn’t support the rollback of initial sales, cancellations, or transfer transactions.
- Feature Incompatibility: The system doesn’t support rollbacks for asset transactions involving ramps, usage-based products, or Dynamic Revenue Orchestration features.