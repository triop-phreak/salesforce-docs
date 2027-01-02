---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63daa6f11c7312aeb105bf6076bdb1ca8cca0c85339219db1b097abb58f9d487
title: Bulk Edit Line Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-bulk-edit-line-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25e2feebb6b96bbc1a1851bc239273bf56bf98afc1f1b30edb804f0096ce4c22
products:
  - Media
---

# Bulk Edit Line Item Input

Define a line-item-level bulk edit unit, including classification metadata and the detailed records to update.

## JSON Example


```nolang
{
  "derivedLineItemTag": "Static Simple Product",
  "lineDetails": [
    {
      "attributes": {
        "id": "a3Dxx0000008AbcEAE",
        "type": "AdQuoteLine"
      },
      "fieldValues": {
        "budgetAmount": {
          "value": 5000
        }
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`derivedLineItemTag`|String|Computed classification for the line item that controls how field-configuration logic is applied.|Optional|67.0|
|`lineDetails`|[Bulk Edit Line Item Detail Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-detail-input.md)[]|Collection of quote line and ad quote line records that should be updated for this line item.|Optional|67.0|

