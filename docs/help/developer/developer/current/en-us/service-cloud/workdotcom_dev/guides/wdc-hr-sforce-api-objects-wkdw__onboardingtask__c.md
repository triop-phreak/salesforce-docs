---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98131529a315f7360afd2a108df156aa312bfff2671872bf0c9972088a437b03
title: wkdw__OnboardingTask__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-hr-sforce-api-objects-wkdw__onboardingtask__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-hr-sforce-api-objects-wkdw__onboardingtask__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ac39af2dd2497cd687117c1f6e951ee0776f2590d85d44d354d6d4f54083dd7
products:
  - Work.com
---

# wkdw\_\_OnboardingTask\_\_c

Custom object that represents a reusable task definition that defines the task assigned to an employee in a transition plan template.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                           | Type      | Properties                                                                   | Description                                                                                                                                                                                            |
| ------------------------------- | --------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LastActivityDate                | date      | Filter, Group, Nillable, Sort                                                | The date for when a user last did something related to the record                                                                                                                                      |
| LastReferencedDate              | dateTime  | Filter, Nillable, Sort                                                       | The timestamp for when the current user last viewed a record related to this record.                                                                                                                   |
| LastViewedDate                  | dateTime  | Filter, Nillable, Sort                                                       | The timestamp for when the current user last viewed this record. A null value can mean that the record was only referenced and not viewed.                                                             |
| Name                            | string    | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update | The task name.                                                                                                                                                                                         |
| OwnerId                         | reference | Create, Defaulted on create, Filter, Group, Sort, Update                     | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran `create()`.                                                                                  |
| wkdw\_\_Description\_\_c        | string    | Create, Filter, Group, Nillable, Sort, Update                                | A description for the task assigned to an employee in the transition checklist. This field is available in API version 56.0 and later. If left blank, the text in the Task Description field is shown. |
| wkdw\_\_DisplayDescription\_\_c | string    | Create, Filter, Group, Nillable, Sort, Update                                | Displays the description for the task assigned to an employee in the transition checklist. This field is available in API version 56.0 and later. If left blank, the Description is used.              |
| wkdw\_\_DisplayName\_\_c        | string    | Create, Filter, Group, Sort, Update                                          | The task name that employees see in the onboarding checklist. This field is available in API version 56.0 and later. If left blank, the Task Name is used.                                             |
| wkdw\_\_FlowAPIName\_\_c        | string    | Create, Filter, Group, Sort, Update                                          | API name of the flow associated with this task. This field is available in API version 56.0 and later.A flow is optional in order to complete an assigned Task.                                        |
