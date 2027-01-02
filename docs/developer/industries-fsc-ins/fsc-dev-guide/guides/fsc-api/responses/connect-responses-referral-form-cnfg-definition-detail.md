---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b8968534f9ad0b3f2d0b8c374ebeea9a0f4ed1a73309a9d70d96592450edabc
title: Referral Form Configuration Definition Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-definition-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-definition-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a4b48a964901ff24cf8225bbfbebaa283690c64f7cd4c6d6aa0a414c6a5319
products:
  - Financial Services
---

# Referral Form Configuration Definition Detail

Output representation of the complete referral form configuration definition, with the top-level definition record and its steps, sections, fields, visibility criteria, welcome screen, and success screen.

## JSON Example


```nolang
{
  "definition": {
    "id": "a0X5g000000ABcD",
    "name": "Standard Inbound Referral",
    "description": "Default form for inbound referrals",
    "isActive": true
  },
  "steps": [
    {
      "id": "a0Y5g000000ABEF",
      "label": "Client Information",
      "isActive": true,
      "sequence": 1,
      "sections": [
        {
          "id": "a0Z5g000000ABGH",
          "label": "Contact Details",
          "description": "Client contact information",
          "isActive": true,
          "isVisibilityConditional": false,
          "sequence": 1,
          "fields": [
            {
              "id": "a1A5g000000ABIJ",
              "sequence": 1,
              "apiName": "Referral__c.ClientName__c",
              "label": "Client Name",
              "type": "Text",
              "isRequired": true
            }
          ],
          "criteria": null
        },
        {
          "id": "a0Z5g000000ABMN",
          "label": "Business Information",
          "description": "Only shown for business referrals",
          "isActive": true,
          "isVisibilityConditional": true,
          "sequence": 2,
          "fields": [
            {
              "id": "a1A5g000000ABOP",
              "sequence": 1,
              "apiName": "Referral__c.ClientBusinessName__c",
              "label": "Business Name",
              "type": "Text",
              "isRequired": true
            }
          ],
          "criteria": {
            "id": "a1B5g000000ABQR",
            "logicalExpression": "1",
            "triggerConditions": [
              {
                "id": "a1C5g000000ABST",
                "sequence": 1,
                "apiName": "Referral__c.IsBusinessReferral__c",
                "operator": "Equals",
                "value": "true"
              }
            ]
          }
        }
      ]
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`definition`|[Referral Form Configuration Definition](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-definition.md)|Top-level details of the referral form configuration definition.|Big, 67.0|67.0|
|`steps`|[Referral Form Configuration Definition Step](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referal-form-cnfg-definition-step.md)[]|List of steps in the referral form and the associated sections, fields, and visibility conditions.|Big, 67.0|67.0|
|`successScreen`|[Referral Form Configuration Success Screen](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-screen.md)|Configuration details for the success screen shown after a referral is submitted. Shows `null` when no success screen is configured.|Big, 67.0|67.0|
|`welcome`|[Referral Form Configuration Welcome](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome.md)|Configuration details shown on the welcome screen before the first step of the referral intake.|Big, 67.0|67.0|

