---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c42bdc9e413752f33bd63aab038d5b8756181dd1d24ba3b72806b8febf6bf60
title: wkdw__EmployeeWorkExperience__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-ew-sforce-api-objects-wkdw__employeeworkexperience__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-ew-sforce-api-objects-wkdw__employeeworkexperience__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f1fb000cfb0b72b70116ccb70fd432c624dcdc0fc49ff071991d1f4734ba98
products:
  - Work.com
---

# wkdw\_\_EmployeeWorkExperience\_\_c

Stores work experience of an employee in the Employee Workspace community. This object is available in orgs that have the Employee Workspace managed package installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                       | Type      | Properties                                                                                 | Description                                                                                                                                                              |
| --------------------------- | --------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LastReferencedDate          | dateTime  | Filter, Nillable, Sort                                                                     | The timestamp for when the current user last viewed a record related to this record.                                                                                     |
| LastViewedDate              | dateTime  | Filter, Nillable, Sort                                                                     | The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed. |
| Name                        | string    | Aggregatable, Create, Defaulted On Create, Filter, Group, idLookup, Nillable, Sort, Update | The name of an employee’s work experience.                                                                                                                               |
| OwnerId                     | reference | Aggregatable, Create, Defaulted On Create, Filter, Group, NamePointing, Sort, Update       | The ID of the user who owns the work experience record.                                                                                                                  |
| wkdw\_\_CompletionDate\_\_c | date      | Aggregatable, Create, Filter, Group, Nillable, Sort, Update                                | The date when the work was completed. If the completion date isn’t specified, the work is marked as ongoing.                                                             |
| wkdw\_\_Description\_\_c    | textarea  | Create, Nillable, Update                                                                   | The description of an employee’s work experience.                                                                                                                        |
| wkdw\_\_Ongoing\_\_c        | boolean   | Defaulted On Create, Filter, Group, Sort                                                   | Indicates if the specified work is an ongoing experience.                                                                                                                |
| wkdw\_\_Role\_\_c           | string    | Aggregatable, Create, Filter, Group, Sort, Update                                          | The role of an employee in the work experience.                                                                                                                          |
| wkdw\_\_StartDate\_\_c      | date      | Aggregatable, Create, Filter, Group, Sort, Update                                          | The date when the work was started.                                                                                                                                      |
| wkdw\_\_URLs\_\_c           | textarea  | Create, Nillable, Update                                                                   | Related URLs, separated by line breaks, for the work experience.                                                                                                         |
