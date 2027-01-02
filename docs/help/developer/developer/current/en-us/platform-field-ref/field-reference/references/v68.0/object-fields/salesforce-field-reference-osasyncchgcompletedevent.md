---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97a64cf8ef7db988d7824cf1c231844649c0c1d55616796b2c4f2d53430bcf65
title: OSAsyncChgCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-osasyncchgcompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-osasyncchgcompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f7b15b874c3dcdba966707a834d530e2862d55a4efab478bf0d056f948e327
products:
  - Salesforce Platform
---

# OSAsyncChgCompletedEvent

An event that allows the processing of the credit memo, invoices, and other entities after a bulk action has successfully completed. The event provides all of the values that would exist on the synchronous APIs. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OSAsyncChgCompletedEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_osasyncchgcompletedevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action Type|string| |255| | |
|`AsyncOperationLogId`|Async Operation Log ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|string| |40| | |
|`EventUuid`|Order Summary Async Change Completed Event Event UUID|string| |36| | |
|`FeeChangeOrderId`|Order ID|reference| |18| | |
|`GrandTotalAmount`|Grand Total Amount|double| | |18|2|
|`InFulfillmentChangeOrderId`|Order ID|reference| |18| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`PostFulfillmentChangeOrderId`|Order ID|reference| |18| | |
|`PreFulfillmentChangeOrderId`|Order ID|reference| |18| | |
|`ReplayId`|Order Summary Async Change Completed Event Replay ID|string| |1000| | |
|`TotalAdjDistAmount`|Total Adjustment Distributed Amount|double| | |18|2|
|`TotalAdjDistTaxAmount`|Total Adjustment Distributed Tax Amount|double| | |18|2|
|`TotalAdjustedDeliveryAmount`|Total Adjusted Delivery Amount|double| | |18|2|
|`TotalAdjustedDeliveryTaxAmount`|Total Adjusted Delivery Tax Amount|double| | |18|2|
|`TotalAdjustedProductAmount`|Total Adjusted Product Amount|double| | |18|2|
|`TotalAdjustedProductTaxAmount`|Total Adjusted Product Tax Amount|double| | |18|2|
|`TotalAmount`|Total Amount|double| | |18|2|
|`TotalExcessFundsAmount`|Total Excess Funds Amount|double| | |18|2|
|`TotalFeeAmount`|Total Fee Amount|double| | |18|2|
|`TotalFeeTaxAmount`|Total Fee Tax Amount|double| | |18|2|
|`TotalRefundableAmount`|Total Refundable Amount|double| | |18|2|
|`TotalRequiredFundsAmount`|Total Required Funds Amount|double| | |18|2|
|`TotalTaxAmount`|Total Tax Amount|double| | |18|2|

