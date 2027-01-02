---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2fd26d2f0b3bee7b0a43c5aed8a1d4c6cff3daf6353a717a8b55e4993d68080
title: Referral Detail Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-field-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-field-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85d9c80f67a1f291594ad1703bb2203f8cf7bcadd3a664efcdfafe329d0c527e
products:
  - Financial Services
---

# Referral Detail Field

Output representation of a field within a section of a card.

## JSON Example


```nolang
{
  "fieldId": "a1A5g000000ABIJ",
  "sequence": 1,
  "objectApiName": "Referral",
  "fieldApiName": "ReferralType",
  "format": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldId`|String|ID of the field.|Big, 68.0|68.0|
|`sequence`|Integer|Display order of the field within the card section, starting from 1.|Big, 68.0|68.0|
|`objectApiName`|String|API name of the Salesforce object that the field belongs to. Valid values are `Referral`, `PartyProfile`, and `Account`.|Big, 68.0|68.0|
|`fieldApiName`|String|API name of the field.|Big, 68.0|68.0|
|`format`|String|Numeric display format for Metrics-section fields. Valid values are `Abbreviated`, `Standard`, or `Multiplier`. Null for List fields and for legacy records saved before this field existed.|Big, 68.0|68.0|
