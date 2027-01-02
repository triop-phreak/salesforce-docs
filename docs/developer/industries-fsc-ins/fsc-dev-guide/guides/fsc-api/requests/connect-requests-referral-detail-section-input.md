---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02bd503ba2e33be1ea7776a909528ba12cd96c4846555e7066518b1314bfb7aa
title: Referral Detail Section Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-section-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-section-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed80914eb65a259aee41f514555e1411bbfcb37dbb95439186ce0931f6d1d189
products:
  - Financial Services
---

# Referral Detail Section Input

Input representation of a section in a referral card layout card, including its rendering type and fields.

## JSON Example


```nolang
{
  "clientKey": "section-details",
  "label": "Referral Details",
  "sequence": 1,
  "sectionType": "List",
  "fields": [
    {
      "clientKey": "field-type",
      "sequence": 1,
      "objectApiName": "Referral",
      "fieldApiName": "ReferralType",
      "format": "Abbreviated"
    },
    {
      "clientKey": "field-status",
      "sequence": 2,
      "objectApiName": "Referral",
      "fieldApiName": "Status",
      "format": "Abbreviated"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`clientKey`|String|Client-generated identifier that correlates a new section to the saved record before an ID is assigned. Required for new sections. Must be unique within the request.|Required|68.0|
|`sectionId`|String|ID of the section. Null when the section hasn't been saved yet.|Optional|68.0|
|`label`|String|Display name of the section. Optional. When blank, the section is saved and rendered without a name header.|Optional|68.0|
|`sequence`|Integer|Display order of the section, starting from 1.|Required|68.0|
|`sectionType`|String|Rendering type of the section. Valid values are `List` and `Metrics`. `Metrics` sections accept numeric fields only.|Required|68.0|
|`fields`|[Referral Detail Field Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-field-input.md)[]|List of fields in the section, in display order. Fields that are omitted are deleted.|Required|68.0|
