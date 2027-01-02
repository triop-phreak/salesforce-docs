---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b38e898f1b1cb9406ad16ef5c6720cd24a916a6b9c3d4f72ec9b3faee448a8f
title: Survey Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-survey-version-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-survey-version-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82f9bc2b5fd7d4d8ccb451ecf3d8c74704d93f85c452e113f16caa5cb6e2a49a
products:
  - Data 360
---
# Survey Version DMO

The Survey Version DMO represents a version of a survey.

## Object API Name

`ssot__SurveyVersion__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Survey Version Id (`ssot__Id__c`)

## Relationships

| Object                  | Field                 | Cardinality      | Related Object | Related Field     |
| ----------------------- | --------------------- | ---------------- | -------------- | ----------------- |
| Survey                  | Active Survey Version | Many To One: N:1 | Survey Version | Survey Version ID |
| Survey Question Section | Survey Version        | Many To One: N:1 | Survey Version | Survey Version ID |
| Survey Response         | Survey Version        | Many To One: N:1 | Survey Version | Survey Version ID |
| Survey Version          | Survey                | Many To One: N:1 | Survey         | Survey ID         |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date          | `ssot__CreatedDate__c`            | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Description           | `ssot__Description__c`            | The survey version description.                                                                                                                                       | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the survey version.                                                                      | text      |
| Last Modified Date    | `ssot__Last ModifiedDate__c`      | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                  | `ssot__Name__c`                   | The name of the survey version.                                                                                                                                       | text      |
| Survey                | `ssot__SurveyId__c`               | A reference ID to the survey for the version.                                                                                                                         | text      |
| Survey Status         | `ssot__SurveyStatus__c`           | A status of the survey version.                                                                                                                                       | text      |
| Survey Subject        | `ssot__SurveySubjectId__c`        | A reference ID to the subject for the survey subject.                                                                                                                 | text      |
| Survey Version Id     | `ssot__Id__c`                     | A unique ID used as the primary key for the survey version DMO.                                                                                                       | text      |
| Version Number        | `ssot__VersionNumber__c`          | A version number of the survey version.                                                                                                                               | text      |
