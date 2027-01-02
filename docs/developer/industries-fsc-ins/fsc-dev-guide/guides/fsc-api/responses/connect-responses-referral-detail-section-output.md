---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20ccdf0f689f197be3acb4bd0d4f28730626c28d15d771bb03a4ee1ca883e4d9
title: Referral Detail Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-section-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-section-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3f2d8b96d89270957990042cc3a4377b065ef012743323867576918b75a2170
products:
  - Financial Services
---

# Referral Detail Section

Output representation of a section within a card.

## JSON Example


```nolang
{
  "sectionId": "a0Z5g000000ABGH",
  "label": "Referral Details",
  "sequence": 1,
  "sectionType": "List",
  "fields": [
    {
      "fieldId": "a1A5g000000ABIJ",
      "sequence": 1,
      "objectApiName": "Referral",
      "fieldApiName": "ReferralType",
      "format": null
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`sectionId`|String|ID of the section within the card.|Big, 68.0|68.0|
|`label`|String|Display name of the section.|Big, 68.0|68.0|
|`sequence`|Integer|Display order of the section within the card, starting from 1.|Big, 68.0|68.0|
|`sectionType`|String|Rendering type of the section. Valid values are `List` and `Metrics`.|Big, 68.0|68.0|
|`fields`|[Referral Detail Field](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-field-output.md)[]|List of fields in the section, in display order.|Big, 68.0|68.0|
