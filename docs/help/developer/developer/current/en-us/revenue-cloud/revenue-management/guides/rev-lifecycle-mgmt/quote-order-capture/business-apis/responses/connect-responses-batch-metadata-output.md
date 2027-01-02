---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e53743e8d8ed66f645db89e28aa628679d8325f1a3f35e792953a190fefc9f
title: Batch Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/responses/connect-responses-batch-metadata-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-batch-metadata-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 552c5a935477cba0005d91d03e9283d5b978dceb8d847f43407b501463bc4511
products:
  - Revenue Cloud
---

# Batch Metadata

Output representation of the metadata that describes the available batches for a context.

## JSON Example

This example response shows the metadata that describes the available batches for a context.


```nolang
{
  "parentContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
  "totalBatches": 3,
  "batchId": "b1f2c3d4-5678-90ab-cdef-1234567890ab"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`batchId`|String|ID of the batch for the context.|Small, 68.0|68.0|
|`parentContextId`|String|ID of the parent context that the batches belong to.|Small, 68.0|68.0|
|`totalBatches`|Integer|Total number of batches available for the context.|Small, 68.0|68.0|

