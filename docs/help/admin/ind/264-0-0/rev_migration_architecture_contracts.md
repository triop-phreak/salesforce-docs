---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2c5a1bf5b731cfd8ba3ae20cbc8fe369ecd523c5a8a6bd8336167cb480de28
title: Contracts Architecture Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_architecture_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52dd0d1b19a812d90ab661050e1e51425e68b96e17d1c2538dbac1d80f9b2a40
description: A key question that many customers explore is whether to rearchitect the modeling of contracts in Revenue Cloud to better use new capabilities.
products:
  - Revenue Cloud
release: "264"
---
# Contracts Architecture Changes

A key question that many customers explore is whether to rearchitect the modeling of contracts in Revenue Cloud to better use new capabilities.

## Contract Model in CPQ

In CPQ, contract management is often a manual and disconnected process.

- Contracts are typically generated from quotes or orders, and are relatively static.
- Amendments and renewals require creating quotes and linking them back to the original contract.
- Mid-term changes are complex.
- Legal teams typically worked in Word or external Contract Lifecycle Management (CLM) tools.

## Redesign of Contract Lifecycle

If you're using another CLM tool, utilize the migration process to evaluate your options and consolidate into Revenue Cloud. Its native CLM unifies contract creation, negotiation, signing, and obligation tracking in one place.

- Legal teams can manage template libraries and clause libraries.
- Clauses can be generated automatically based on deal parameters such as contract value, customer tier, and geography.
- Redline summarization can reduce negotiation cycle time.
- Real-time compliance is checked during contract creation.
- Digital signatures are integrated. DocuSign is available by default and others are available through API.
- Post-signature obligation tracking replaces manual calendar reminders and spreadsheet tracking.

Before configuring CLM, map your current contract creation and approval process. Identify which contract types are highest in volume and highest in risk, and prioritize those contract types for CLM automation.

#### See Also

- [Learn About and Implement Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_learn_about_and_implement_salesforce_contracts.htm&language=en_US)
- [Manage Your CPQ Subscriptions and Assets](https://help.salesforce.com/s/articleView?id=sales.cpq_manage_subs_assets_overview.htm&language=en_US)