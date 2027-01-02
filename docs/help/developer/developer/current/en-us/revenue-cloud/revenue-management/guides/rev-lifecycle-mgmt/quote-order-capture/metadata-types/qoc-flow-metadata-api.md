---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 667207d1407f8eae3bfee31fd32e933612a899cb8e55681b382e7bd8f183f993
title: Flow for Transaction Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/metadata-types/qoc-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/qoc-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e8804b505717ff530fbff3381aa0b348cfc06de6eaae77eb9b3e98b21a47b4
products:
  - Revenue Cloud
---

# Flow for Transaction Management

The flow for Transaction Management represents the metadata associated with a flow. With Flow, you can create an application that takes users through a series of pages to query and update the records in the database. You can also run logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Transaction Management exposes additional actionType values for the FlowActionCall metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values for Transaction Management are `createContract`—Create a contract from a specific quote record; `createOrderFromQuote`—Create a draft order from a quote record; `createServiceDocument`—Create service documents from work orders, work order line items, or service appointments; `deepCloneSalesTransaction`—Clone a quote or an order, including full object graph with related objects, selected lines, or selected groups. Added in API version 67.0 and later; `getRenewableAssetsSummary`—Retrieve details about renewable assets in a given order. You can use this information to create renewal opportunities. Added in API version 64.0 and later; `createOrUpdateAssetFromOrder`—Create an asset for each order item in the specified order. New assets are created for a new order. Modify existing assets for change order requests, such as a renewal or a cancellation; `createOrUpdateAssetFromOrderItem`—Create assets from individual order items within an order. Track assets after the individual line items of an order reach a certain stage in their lifecycle, such as submitted, fulfilled, or provisioned. If the order item is part of a renewal, an amendment, or a cancellation, existing assets are changed; `initiateAmendment`—Initiate and execute the amendment of an asset; `initiateRenewal`—Initiate and execute the renewal of an asset; `initiateCancellation`—Initiate and execute the cancellation of an asset; `initiateRollBackLastAction`—Initiate the reversal of the last action on an asset to rectify any transactional errors or to meet changing business requirements; `createOrdersFromQuote`—Create multiple orders from a single quote instead of a single order, ensuring easier order management and fulfillment operations; `initiateTransfer`—Transfer an asset or multiple assets from one account to another; or `syncQuoteOpportunity`—Sync quote line items to the matching opportunity line items so that forecasts stay up to date.|

