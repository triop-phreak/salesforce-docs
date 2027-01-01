---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e2b94c45c8951354113a8814f860984848a0dbecead4c7fa112ef8add62012
title: Personalization Schema DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/data-model-objects/personalization-schema-dmo.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalization-schema-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 764a698bee7424717dad89ad6f654b05a69daf5097db6f16a18383139021d085
products:
  - Salesforce Personalization
---
# Personalization Schema DMO

The Personalization Schema Data Model Object (DMO) defines how personalized results are presented to visitors. For example, the schema can present personalized results as a list of product recommendations, or present manually-defined information, like specific record data, a call to action banner, or an image.

## Object API Name

`PersonalizationSchema__dlm`

## Primary Key

Personalization Schema (`Id__c`)

## All Fields

| Field Name           | Field API Name           | Description                                                                                           | Data Type |
| -------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------- | --------- |
| Name                 | `Name__c`                | Name applied to the Personalization Schema.                                                           | text      |
| Description          | `Description__c`         | Optional description for the Personalization Schema.                                                  | text      |
| Personalization Type | `PersonalizationType__c` | The type of personalization presented to the visitor. For example, Recommendations or Manual Content. | text      |
| Content Object       | `ContentObject__c`       | The logical name of the object where the personalized content originated.                             | text      |
| Last Modified Date   | `LastModifiedDate__c`    | The date when a user last modified the record.                                                        | dateTime  |
| Created Date         | `CreatedDate__c`         | The date a record was created.                                                                        | dateTime  |
