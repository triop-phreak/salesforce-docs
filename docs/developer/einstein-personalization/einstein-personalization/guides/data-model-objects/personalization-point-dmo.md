---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f766d3ca6640980b433db870c11b50923bd9b65579cc7e641f7d5053dee6b3f8
title: Personalization Point DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/personalization-point-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalization-point-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dff36fbc61f86e9cec35578eefd93cc2b75d3b1eb5287e88646c84793de722e
products:
  - Salesforce Personalization
---
# Personalization Point DMO

The Personalization Point Data Model Object (DMO) defines a specific personalization experience point, like a grid location in Experience Builder, that is eligible for a personalization decision.

## Object API Name

`PersonalizationPoint__dlm`

## Primary Key

Personalization Point (`Id__c`)

## All Fields

| Field Name                   | Field API Name               | Description                                                                                                               | Data Type |
| ---------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------- |
| Developer Name               | `DeveloperName__c`           | Name of the personalization point in a code-friendly format.                                                              | text      |
| Name                         | `Name__c`                    | Name applied to the Personalization Point.                                                                                | text      |
| Description                  | `Description__c`             | Optional description for the Personalization Point.                                                                       | text      |
| Personalization Schema       | `PersonalizationSchemaId__c` | Personalization schema used by this point to define the shape of the personalized data returned by the selected decision. | text      |
| Personalization Point Status | `Status__c`                  | Current status of the personalization point. For example, Active, Processing, or Deleting.                                | text      |
| Profile Data Graph Id        | `ProfileDataGraphId__c`      | Data graph containing precomputed profile data for use by the Personalizer.                                               | number    |
| Source                       | `Source__c`                  | The Personalization source. For example, the Personalization App or Experience Builder                                    | text      |
| Last Modified Date           | `LastModifiedDate__c`        | The date when a user last modified the record.                                                                            | dateTime  |
| Created Date                 | `CreatedDate__c`             | The date the record was created.                                                                                          | dateTime  |
