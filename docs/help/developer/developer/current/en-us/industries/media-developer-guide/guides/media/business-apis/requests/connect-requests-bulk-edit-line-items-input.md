---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f9239bcc0d70b4933902840aa6279d589b582dfcb7ec28b675c1d7273a323d
title: Bulk Edit Line Items Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-bulk-edit-line-items-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-items-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2a50873c35c08cd5fc8fadff6a6324844486248d2bd74761dd9137550b3dce2
products:
  - Media
---

# Bulk Edit Line Items Input

Submit media plan identifiers and line item update instructions to process bulk line item edits asynchronously.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adQuoteId`|String|Identifier of the ad quote associated with the media plan being updated.|Optional|67.0|
|`correlationId`|String|Client-supplied identifier used to trace this request across async processing components.|Optional|67.0|
|`lineItems`|[Bulk Edit Line Item Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-input.md)[]|Collection of line item payloads that define the records and fields to update.|Optional|67.0|
|`quoteId`|String|Identifier of the quote that owns the media plan line items targeted by this request.|Optional|67.0|

