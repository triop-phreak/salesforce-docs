---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2eeecf371b17957b291d92efa4ccf8089f215e49bbfb8f8a12c8b73604d539f4
title: Referral Detail Card Layout Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-card-layout-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-layout-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e43d1aa526d5bd0dff97e64dbc49e016818ee9f0107ea0728caeb7d16215f59e
products:
  - Financial Services
---

# Referral Detail Card Layout Input

Input representation of the details to create or update a referral card layout, including the layout definition and the ordered list of cards, sections, and fields.

## JSON Example


```nolang
{
  "definition": {
    "name": "Standard Referral Detail",
    "developerName": "Standard_Referral_Detail",
    "description": "Default cards for the referral record page",
    "isActive": true
  },
  "cards": [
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
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`definition`|[Referral Detail Card Layout Definition Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-layout-definition-input.md)|Card layout definition, including the name, API name, description, and active state.|Required|68.0|
|`cards`|[Referral Detail Card Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-card-input.md)[]|List of cards in the layout, in display order, to create or update. Cards that are omitted are deleted.|Required|68.0|