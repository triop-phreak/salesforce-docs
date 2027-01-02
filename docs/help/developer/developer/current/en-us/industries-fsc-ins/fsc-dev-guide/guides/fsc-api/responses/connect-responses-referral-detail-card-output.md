---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0241cebd9c25409ebe1acf2de3697633703c538f18addcb6dfd206fd383accb7
title: Referral Detail Card
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 330900c4c91c122cf5fe99abc6deb1d34faf9b4bd94a6db715463c2873fca4fd
products:
  - Financial Services
---

# Referral Detail Card

Output representation of a card in the referral detail card layout record.

## JSON Example


```nolang
{
  "cardId": "a0Y5g000000ABEF",
  "label": "Referral Summary",
  "sequence": 1,
  "sections": [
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
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`cardId`|String|ID of the card.|Big, 68.0|68.0|
|`label`|String|Display name of the card.|Big, 68.0|68.0|
|`sequence`|Integer|Display order of the card on the UI, starting from 1.|Big, 68.0|68.0|
|`sections`|[Referral Detail Section](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-section-output.md)[]|List of sections in the card, in display order.|Big, 68.0|68.0|
