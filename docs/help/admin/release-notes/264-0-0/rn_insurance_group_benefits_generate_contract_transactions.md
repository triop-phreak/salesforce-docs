---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36cd517c43bd11663331a7eb47d68eb4e5d0496a294864fe52326ad374f2ecdb
title: Generate Contract Transactions from Policy Transactions On Demand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_generate_contract_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_generate_contract_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c50d558662d01f1e8488b3455ce4973d41f2ead520aa8d8cae4ec27e6d8595
description: Capture the financial impact of policy lifecycle operations at the contract level by rolling up eligible policy transactions and policy transaction details into contract transactions and contract transaction details. Process only policy transactions that haven't already been rolled up, so each rollup includes only new enrollments, endorsements, renewals, or cancellations and avoids duplicate accounting. Configure transaction detail granularity for summary reporting or more detailed financial breakdowns throughout the contract lifecycle.
products:
  - Cross Cloud
release: "264"
---
# Generate Contract Transactions from Policy Transactions On Demand

Capture the financial impact of policy lifecycle operations at the contract level by rolling up eligible policy transactions and policy transaction details into contract transactions and contract transaction details. Process only policy transactions that haven't already been rolled up, so each rollup includes only new enrollments, endorsements, renewals, or cancellations and avoids duplicate accounting. Configure transaction detail granularity for summary reporting or more detailed financial breakdowns throughout the contract lifecycle.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Invoke the standalone Contract Transaction Rollup API with a contract identifier. Set transaction detail granularity during quote-to-contract conversion, and the configured level is applied throughout enrollment, endorsements, renewals, and contract transaction rollups.