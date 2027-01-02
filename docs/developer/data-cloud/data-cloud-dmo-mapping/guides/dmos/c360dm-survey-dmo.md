---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e07c866f9d455691638d2acabce184ff9f2a6c758de26fe76e7a81c98e89aa7
title: Survey DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-survey-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-survey-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85e793babf8dfccaf0b61b3fcf534eb91462d03bad61be2bf73e52fcddbc6404
products:
  - Data 360
---
# Survey DMO

The Survey DMO represents a structured set of questions that collects information or feedback from respondents.

## Object API Name

`ssot__Survey__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Survey Id (`ssot__Id__c`)

## Relationships

| Object         | Field                 | Cardinality      | Related Object | Related Field     |
| -------------- | --------------------- | ---------------- | -------------- | ----------------- |
| Survey         | Active Survey Version | Many To One: N:1 | Survey Version | Survey Version ID |
| Survey Subject | Survey                | Many To One: N:1 | Survey         | Survey ID         |
| Survey Version | Survey                | Many To One: N:1 | Survey         | Survey ID         |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Active Survey Version | `ssot__ActiveSurveyVersionId__c`  | A reference ID to the active version for the survey.                                                                                                                  | text      |
| Created Date          | `ssot__CreatedDate__c`            | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source           | `ssot__DateSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DateSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Description           | `ssot__Description__c`            | The survey description.                                                                                                                                               | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the survey.                                                                              | text      |
| Last Modified Date    | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                  | `ssot__Name__c`                   | The name of the survey.                                                                                                                                               | text      |
| Name Prefix           | `ssot__NamePrefix__c`             | The name prefix of the survey.                                                                                                                                        | text      |
| Survey Id             | `ssot__Id__c`                     | A unique ID used as the primary key for the survey DMO.                                                                                                               | text      |
| Survey Type           | `ssot__SurveyType__c`             | The type of the survey.                                                                                                                                               | text      |
