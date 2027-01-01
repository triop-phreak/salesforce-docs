---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9530e61883faa9cbc68554aaad305fedb162041056367df37d87f8dfdcd8e421
title: Changed Metadata Type in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dro_changed_metadata_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_changed_metadata_type.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f727a9e6edff4fa35529e4093ee6e7d619af6891f67adf0c33b615f43e967ec8
description: The Flow metadata type has these new actionType values to manage complex sales transactions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Metadata Type in Dynamic Revenue Orchestrator

The Flow metadata type has these new actionType values to manage complex sales transactions.

## Salesforce Flow

Decompose a sales transaction, such as a quote or an order

Use the new `decomposeSalesTransaction` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Post a credit memo in Draft status, and update the status to Posted

Use the new `orchestrateSalesTransaction` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Orchestrate a transaction, such as a collection plan, by composing and executing a fulfillment plan

Use the new `orchestrateTransaction` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

#### See Also

- [_Revenue Cloud Developer Guide_: Flow for Dynamic Revenue Orchestrator](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_flow_metadata_api.htm)