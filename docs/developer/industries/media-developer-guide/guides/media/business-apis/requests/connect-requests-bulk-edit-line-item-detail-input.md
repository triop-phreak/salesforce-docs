---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8598d59580b12e81b16a996bc5d52045920cfbf854afebd3fe8ac30b08b6080
title: Bulk Edit Line Item Detail Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-bulk-edit-line-item-detail-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-detail-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a265541586e883981b568c024536656134a73cb3aa0f48a35c4db9c2532156b1
products:
  - Media
---

# Bulk Edit Line Item Detail Input

Describe each editable record entry, including the record metadata and field values to apply during a bulk edit run.

## JSON Example


```nolang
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributes`|[Bulk Edit Line Item Attributes Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-attributes-input.md)|Record metadata that identifies which line item or related record this detail entry updates.|Optional|67.0|
|`fieldValues`|Map\<String, [Media Plan Object Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-media-plan-object-input.md)>|Map of API field names to values that must be updated on the target record.|Optional|67.0|

