---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f49623303c2e7bf3f3c5396efa610613cc279bbc2880f7c8b0b52d9549f35a5
title: Survey Question DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-survey-question-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-survey-question-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07fd36846e3cfe60d9d38eeb1f2a7b6157cc7a57efe8e36f336792aa98c61f59
products:
  - Data 360
---
# Survey Question DMO

The Survey Question DMO represents a specific question in a survey.

## Object API Name

`ssot__SurveyQuestion__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Survey Question Id (`ssot__Id__c`)

## Relationships

| Object                   | Field                   | Cardinality      | Related Object          | Related Field      |
| ------------------------ | ----------------------- | ---------------- | ----------------------- | ------------------ |
| Survey Question          | Survey Question Section | Many To One: N:1 | Survey Question Section | Survey Question ID |
| Survey Question Response | Survey Question         | Many To One: N:1 | Survey Question         | Survey Question ID |

## All Fields

| Field Name              | Field API Name                     | Description                                                                                                                                                           | Data Type |
| ----------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date            | `ssot__CreatedDate__c`             | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source             | `ssot__DataSourceId__c`            | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object      | `ssot__DataSourceObjectId__c`      | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Deprecated              | `ssot__IsDeprecated__c`            | An indicator if the survey question is deprecated.                                                                                                                    | text      |
| Description             | `ssot__Description__c`             | The survey question description.                                                                                                                                      | text      |
| Internal Organization   | `ssot__InternalOrganizationId__c`  | A reference ID to the business unit or other internal organization that owns the survey question.                                                                     | text      |
| Last Modified Date      | `ssot__Last ModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                    | `ssot__Name__c`                    | The name of the survey question.                                                                                                                                      | text      |
| Survey Question Id      | `ssot__Id__c`                      | A unique ID used as the primary key for the survey question DMO.                                                                                                      | text      |
| Survey Question Section | `ssot__SurveyQuestionSectionId__c` | A reference ID to the survey section for the question.                                                                                                                | text      |
| Survey Question Type    | `ssot__SurveyQuestionType__c`      | The type of the survey question.                                                                                                                                      | text      |
