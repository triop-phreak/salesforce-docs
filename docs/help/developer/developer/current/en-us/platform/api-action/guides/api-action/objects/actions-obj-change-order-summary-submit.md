---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dbb2a953f15eafc3e9e309c96c0bd3f3eaea975eb1588018c706860071ffecc
title: Change Order Summary Submit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-change-order-summary-submit.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-change-order-summary-submit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b15fb8621742746887f530548a41b3fbb31f67e449fe1d7a07a1595c0cd1aacb
products:
  - Salesforce Platform
---

# Change Order Summary Submit

Submits the requested changes to an order summary, including item, delivery group, tax, and adjustment changes.

## Resource

```nolang
/services/data/vXX.X/actions/standard/changeOrderSummarySubmit
```

## HTTP Methods

GET, HEAD, POST

## Authentication

Authorization: Bearer _token_

## Format

JSON

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|changeOrderAdjustmentGroupSummariesInput|Collection|A collection of order adjustment group summary changes to submit. Each record contains the details for one adjustment group change.|
|changeOrderDeliveryGroupSummariesInput|Collection|A collection of order delivery group summary changes to submit. Each record contains the details for one delivery group change.|
|changeOrderItemAdjustmentLineSummariesInput|Collection|A collection of order item adjustment line summary changes to submit. Each record contains the details for one adjustment line change.|
|changeOrderItemSummariesInput|Collection|A collection of order item summary changes to submit. Each record contains the details for one item change.|
|changeOrderItemTaxLineItemSummariesInput|Collection|A collection of order item tax line item summary changes to submit. Each record contains the details for one tax line item change.|
|changeOrderReferenceNumber|String|The reference number of the change order associated with the order summary.|
|changeReason|String|The reason for the requested changes to the order.|
|orderSummary|Object|The order summary record to submit changes for.|
|orderSummaryId|ID|Required. The ID of the order summary record to submit changes for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|submitChangeOrderSummaryOutput|Object|The result of submitting the change order summary, including the change order ID and status.|

