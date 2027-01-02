---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4595fc464381896b930d9ccf3cc4de94badf187b81d1e443568ae89c5bcbf551
title: Flow for Dynamic Revenue Orchestrator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/metadata-types/dynamic-revenue-orchestrator-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a9aeabebe369936b2a6e94e3dcbf3a83effeb42475f873362e43f0f34ca919f
products:
  - Revenue Cloud
---

# Flow for Dynamic Revenue Orchestrator

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Dynamic Revenue Orchestrator exposes additional actionType values for the FlowActionCall Metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Dynamic Revenue Orchestrator include `decomposeSalesTransaction`—Decompose a sales transaction, such as a quote, order, or order summary, `freezeSalesTransaction`—Freeze a sales transaction to disable the modification of a line item, `getPointOfNoReturn`—Get details about the point of no return milestone for each line item in a sales transaction, `orchestrateSalesTransaction`—Initiate the orchestration process for a sales transaction, `orchestrateTransaction`—Orchestrate a transaction for any domain-specific object, such as a collection plan for Revenue billing, that requires the composition and execution of a fulfillment plan, `submitOrder`—Submit an order to Dynamic Revenue Orchestrator (DRO) for fulfillment, `submitSalesTransaction`—Initiate the fulfillment process of any sales transaction, such as a quote, an order, or an order summary, or `unfreezeSalesTransaction`—Unfreeze a sales transaction to enable the modification of a line item.|

