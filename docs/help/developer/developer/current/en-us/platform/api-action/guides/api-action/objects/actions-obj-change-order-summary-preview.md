---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71fe6f022e6c44fa281ccc3458855df4618c6c9211e97c8a0f29bd5d14402b6a
title: Change Order Summary Preview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-change-order-summary-preview.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-change-order-summary-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67b14a61c7f087876c05491d5bab050527bea68d64ad68cf4ad1ccf63d515cca
products:
  - Salesforce Platform
---

# Change Order Summary Preview

Previews the requested changes to an order summary without submitting them. Use this action to review changes before submitting.

## Resource

```nolang
/services/data/vXX.X/actions/standard/changeOrderSummaryPreview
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
|changeOrderAdjustmentGroupSummariesInput|Collection|A collection of order adjustment group summary changes to preview. Each record contains the details for one adjustment group change.|
|changeOrderDeliveryGroupSummariesInput|Collection|A collection of order delivery group summary changes to preview. Each record contains the details for one delivery group change.|
|changeOrderItemAdjustmentLineSummariesInput|Collection|A collection of order item adjustment line summary changes to preview. Each record contains the details for one adjustment line change.|
|changeOrderItemSummariesInput|Collection|A collection of order item summary changes to preview. Each record contains the details for one item change.|
|changeOrderItemTaxLineItemSummariesInput|Collection|A collection of order item tax line item summary changes to preview. Each record contains the details for one tax line item change.|
|changeOrderReferenceNumber|String|The reference number of the change order associated with the order summary.|
|changeReason|String|The reason for the requested changes to the order.|
|orderSummary|Object|The order summary record to preview changes for.|
|orderSummaryId|ID|Required. The ID of the order summary record to preview changes for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|previewChangeOrderSummaryOutput|Object|The preview result of the requested change order summary, including estimated impacts before submission.|

