---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 281a7f82a0d8580a0748ee1f714a3c8b68bab55ec3881079d05a6688d50f3df4
title: Preview Cart to Exchange Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-preview-cart-to-exchange-order.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-preview-cart-to-exchange-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7029c7366c4d1918bf7837d1bd7e819e0825f3ff03071cade27f67d742c595da
products:
  - Salesforce Platform
---

# Preview Cart to Exchange Order

Generate preview details of an exchange order for specified order summary, exchange cart ID, and reference record ID.

To access, you need the following permissions: Salesforce Order Management License or Salesforce B2B Commerce License.

This object is available in API version 60.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v59.0/actions/standard/previewCartToExchangeOrder`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`orderSummaryId`|ID|Required. The ID of the order summary record associated with the list of exchanges.|
|`exchangeCartId`|ID|Required. The ID of the cart record containing the items for the exchange order.|
|`referenceId`|ID|Required. The ID of the record that's related to the specified order summary. Only IDs from a return order record are supported.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`changeBalances`|string|A string that contains the calculated amounts resulting from the exchange order.|
|`errors`|string|Following a `400` error response, the error objects show information about the error that occurred. Contains a status code, message, and list of fields.|
|`isSuccess`|boolean|Shows whether the payment sale request was successful.|
|`orderSummaryID`|ID|The ID of the order summary record associated with the list of exchanges.|

