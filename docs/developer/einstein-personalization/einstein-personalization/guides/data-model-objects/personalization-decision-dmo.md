---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e20999a7f54027678e2f3171025cc99b207d26b358b819eb7308b52c3f76d5e0
title: Personalization Decision DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/personalization-decision-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalization-decision-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9de2e261a6aa913f2681129cbb14f6f1ea7121319d7df9add549d1bbca518ff
products:
  - Salesforce Personalization
---
# Personalization Decision DMO

The Personalization Decision Data Model Object (DMO) defines all object properties required to make personalized decisions for a Personalization point. Properties include eligibility criteria (targeting rules), priority settings, and so on.

## Object API Name

`PersonalizationDecision__dlm`

## Primary Key

Personalization Decision (`Id__c`)

## All Fields

| Field Name            | Field API Name                       | Description                                                           | Data Type |
| --------------------- | ------------------------------------ | --------------------------------------------------------------------- | --------- |
| Developer Name        | `DeveloperName__c`                   | Name of the personalization decision in a code-friendly format.       | text      |
| Name                  | `Name__c`                            | Name applied to the Personalization Decision.                         | text      |
| Description           | `Description__c`                     | Optional description for the Personalization Decision.                | text      |
| Personalization Point | `PersonalizationPointId__c`          | Personalization point using the decision.                             | text      |
| Personalizer          | `PersonalizerId__c`                  | Name applied to the associated Personalizer.                          | text      |
| Priority              | `PersonalizationDecisionPriority__c` | Priority value assigned to the decision at the Personalization Point. | number    |
| Criteria              | `Criteria__c`                        | Targeting rules associated with the personalization decision.         | text      |
| Last Modified Date    | `LastModifiedDate__c`                | The date when a user last modified the record.                        | dateTime  |
| Created Date          | `CreatedDate__c`                     | The date a record was created.                                        | dateTime  |
