---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bc70c836a51b8ac82180a0ebed5a12a9a1d654aa8122d6abac9042e92a52c56
title: Personalizer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/personalizer-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalizer-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e87793f0a0247716c6b68fdc0f1c5b758d097ad0261be8e68eca5cacb7dac16
products:
  - Salesforce Personalization
---
# Personalizer DMO

The Personalizer Data Model Object (DMO) defines what additional service is used to provide a complete decision response. For example, to provide a recommendations response, the personalizer uses the recommendation service to provide targeted, personalized results to visitors.

## Object API Name

`Personalizer__dlm`

## Primary Key

Personalizer (`Id__c`)

## All Fields

| Field Name            | Field API Name          | Description                                                                                              | Data Type |
| --------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------- | --------- |
| Name                  | `Name__c`               | Name applied to the Personalizer.                                                                        | text      |
| Developer Name        | `DeveloperName__c`      | Name of the Personalizer in a code-friendly format.                                                      | text      |
| Master Label          | `MasterLabel__c`        | Primary setup object name.                                                                               | text      |
| Description           | `Description__c`        | Optional description for the Personalizer.                                                               | text      |
| Content Object Id     | `ContentObjectId__c`    | The logical name of the object where the personalized content originated.                                | text      |
| Catalog Data Graph Id | `CatalogDataGraphId__c` | Identifier for the data graph containing precomputed catalog data for use by the Personalizer.           | text      |
| Profile Data Graph Id | `ProfileDataGraphId__c` | Data graph containing precomputed profile data for use by the Personalizer.                              | text      |
| Strategy              | `Strategy__c`           | Recommendation strategy selected for this personalization. For example, Top Sellers or Maximize Revenue. | text      |
| Last Modified Date    | `LastModifiedDate__c`   | The date when a user last modified the record.                                                           | dateTime  |
| Created Date          | `CreatedDate__c`        | The date a record was created.                                                                           | dateTime  |
