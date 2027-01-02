---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76e38d140311b415e947e678691a994326390331c83b7a0daaeb96a6437287eb
title: Referral Detail Card Layout Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-detail-card-layout-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f99f522866abe995adefa21ff76fd34260cefdcc7a2c81abf32ee2aa9c9c4847
products:
  - Financial Services
---

# Referral Detail Card Layout Detail

Output representation of a referral detail card layout that includes the layout definition and its card, section, and field tree with server-assigned record IDs.

## JSON Example


```nolang
{
  "definition": {
    "layoutId": "a0X5g000000ABcD",
    "name": "Standard Referral Detail",
    "description": "Default cards for the referral record page",
    "isActive": true,
    "createdDate": "2026-01-15T10:30:00Z",
    "lastModifiedDate": "2026-02-20T14:45:00Z",
    "developerName": "Standard_Referral_Detail"
  },
  "cards": [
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
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`definition`|[Referral Detail Card Layout Summary](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-layout-summary.md)|Card layout definition, including ID, name, API name, description, active state, and audit dates.|Big, 68.0|68.0|
|`cards`|[Referral Detail Card](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-detail-card-output.md)[]|List of cards in the layout, in display order. Each card includes its sections and fields.|Big, 68.0|68.0|
