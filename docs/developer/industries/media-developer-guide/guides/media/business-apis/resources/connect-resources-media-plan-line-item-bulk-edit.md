---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dc9dc3524587401a5c5d45d8deda77f9787db63a60b2e7b0a30dcfae61b9bbc
title: Bulk Edit Media Plan Line Items (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/resources/connect-resources-media-plan-line-item-bulk-edit.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-media-plan-line-item-bulk-edit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daac5c0043d05fe66895847015681919137e4e6b0c51cce9463456bd67ab1605
products:
  - Media
---

# Bulk Edit Media Plan Line Items (POST)

Bulk edit media plan line items by submitting quote and line-level update payloads for asynchronous processing.

## Resource


```nolang
/connect/media/asm/action/mediaPlan/lineItem/bulk-edit
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/media/asm/action/mediaPlan/lineItem/bulk-edit
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "adQuoteId": "0Q0xx0000004AbcCAE",
  "correlationId": "bulk-edit-20260629-0001",
  "lineItems": [
    {
      "derivedLineItemTag": "Configurable Bundled Product",
      "lineDetails": [
        {
          "attributes": {
            "id": "a3Dxx0000008AbcEAE",
            "type": "AdQuoteLine"
          },
          "fieldValues": {
            "startDate": {
              "value": "2026-07-01"
            },
            "endDate": {
              "value": "2026-07-31"
            }
          }
        }
      ]
    }
  ],
  "quoteId": "0Q0xx0000004AbdCAE"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adQuoteId`|String|Identifier of the ad quote associated with the media plan being updated.|Optional|67.0|
|`correlationId`|String|Client-supplied identifier used to trace this request across async processing components.|Optional|67.0|
|`lineItems`|[Bulk Edit Line Item Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-bulk-edit-line-item-input.md)[]|Collection of line item payloads that define the records and fields to update.|Optional|67.0|
|`quoteId`|String|Identifier of the quote that owns the media plan line items targeted by this request.|Optional|67.0|

## Response Body for POST

[Bulk Edit Line Items Response](https://developer.salesforce.com/docs/industries/media-developer-guide/responses/connect-responses-bulk-edit-line-items-output.md)

