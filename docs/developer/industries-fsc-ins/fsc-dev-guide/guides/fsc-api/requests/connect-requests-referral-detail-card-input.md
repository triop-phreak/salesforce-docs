---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3ff3ba1bf2dcc38103214a5cccc802a80cabff1098c436b263916b5140291a5
title: Referral Detail Card Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-card-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37d1501d5db4913a714c435b9a0f4bf761f45a58ba4bdad96fa3b66712ff194f
products:
  - Financial Services
---

# Referral Detail Card Input

Input representation of a card in a referral card layout, including its display order and sections.

## JSON Example


```nolang
{
  "clientKey": "card-summary",
  "label": "Referral Summary",
  "sequence": 1,
  "sections": [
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
    },
    {
      "clientKey": "section-metrics",
      "label": "Value",
      "sequence": 2,
      "sectionType": "Metrics",
      "fields": [
        {
          "clientKey": "field-value",
          "sequence": 1,
          "objectApiName": "Referral",
          "fieldApiName": "EstimatedReferralValue",
          "format": "Abbreviated"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`clientKey`|String|Client-generated identifier that correlates a new card to the saved record before an ID is assigned. Required for new cards. Must be unique within the request.|Required|68.0|
|`cardId`|String|ID of the card. Null when the card hasn't been saved yet.|Required to update a card layout|68.0|
|`label`|String|Display name of the card.|Required|68.0|
|`sequence`|Integer|Display order of the card, starting from 1.|Required|68.0|
|`sections`|[Referral Detail Section Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-section-input.md)[]|Sections in the card, in display order. Sections that are omitted are deleted.|Required|68.0|
