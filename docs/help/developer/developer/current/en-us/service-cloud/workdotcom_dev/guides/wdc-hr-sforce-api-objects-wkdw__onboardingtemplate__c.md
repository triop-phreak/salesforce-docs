---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d546f98597a70ed0ce1f16c985ff03f66a0344cff2fae994323b57b7fb6f04d4
title: wkdw__OnboardingTemplate__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-hr-sforce-api-objects-wkdw__onboardingtemplate__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-hr-sforce-api-objects-wkdw__onboardingtemplate__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17374ec4d28c1473fdc39a1472bf7b5da1395eeb3404804760e5fb335f122c5
products:
  - Work.com
---

# wkdw\_\_OnboardingTemplate\_\_c

Represents a custom object that represents a reusable task definition that defines the task assigned to an employee in a transition plan template.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                    | Type      | Properties                                                                   | Description                                                                                                                                                                                                                                   |
| ------------------------ | --------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LastActivityDate         | date      | Filter, Group, Nillable, Sort                                                | The date for when a user last did something related to the record                                                                                                                                                                             |
| LastReferencedDate       | dateTime  | Filter, Nillable, Sort                                                       | The timestamp for when the current user last viewed a record related to this record.                                                                                                                                                          |
| LastViewedDate           | dateTime  | Filter, Nillable, Sort                                                       | The timestamp for when the current user last viewed this record. A null value can mean that the record was only referenced and not viewed.                                                                                                    |
| Name                     | string    | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update | The template name.                                                                                                                                                                                                                            |
| OwnerId                  | reference | Create, Defaulted on create, Filter, Group, Sort, Update                     | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran `create()`.                                                                                                                         |
| wkdw\_\_Description\_\_c | string    | Create, Filter, Group, Nillable, Sort, Update                                | The description of the template that contains the transition tasks. This field is available in API version 56.0 and later.                                                                                                                    |
| wkdw\_\_IsActive\_\_c    | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update                     | Indicates if the template is active, turns access to transition plan templates on or off, and controls whether a plan template is available for assignment. This field is available in API version 56.0 and later.The default value is false. |
| wkdw\_\_PlanOwner\_\_c   | string    | Create, Filter, Group, Nillable, Sort, Update                                | Indicates if the template is active, turns access to transition plan templates on or off, and controls whether a plan template is available for assignment. This field is available in API version 56.0 and later.The default value is false. |
