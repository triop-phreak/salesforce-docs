---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631443205fd1c802deb75a53831b4f555d311d3058719db7143652b5d7408602
title: Referral Form Configuration Definition Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referal-form-cnfg-definition-step.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referal-form-cnfg-definition-step.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eba42789c648b212e7f78e99946cf111d5d787cbdc6aa780993c1d2b1cfaa4a3
products:
  - Financial Services
---

# Referral Form Configuration Definition Step

Output representation of a single step within a referral form configuration definition, including the information required to render and process that step at runtime.

## JSON Example


```nolang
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
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`criteria`|[Step Section Visibility Criteria](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-visibility-criteria.md)|Conditions that control the visibility of the step. Shows `null` if the step is always visible.|Big, 67.0|67.0|
|`id`|String|ID of the step associated with the referral form configuration definition.|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates whether the step is active and available for use (`true`) or not (`false`).|Big, 67.0|67.0|
|`isVisibility​Conditional`|Boolean|Indicates whether the visibility of the step depends on the configured `criteria` (`true`) or is always visible (`false`).|Big, 67.0|67.0|
|`label`|String|Display name of the step associated with the referral form configuration definition.|Big, 67.0|67.0|
|`sections`|[Referral Form Configuration Step Section](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-step-section.md)[]|List of sections within the step.|Big, 67.0|67.0|
|`sequence`|Integer|Sequence in which the step appears on screen, starting from 1. Lower values appear first on the screen.|Big, 67.0|67.0|

