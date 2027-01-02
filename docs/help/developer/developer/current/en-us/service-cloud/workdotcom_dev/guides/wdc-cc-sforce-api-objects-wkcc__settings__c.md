---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55c810a4e2a5c6966fa8a2566f739733af9e9f3c1a4a8286a19774301b5dece4
title: wkcc__Settings__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkcc__settings__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkcc__settings__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa123551df3bccedae61ef02fe6c23a24e9d8e22b9b5314c7ca2782c4183e86
products:
  - Work.com
---

# wkcc\_\_Settings\_\_c

Settings for the Workplace Command Center application. This object is available in orgs that have Work.com installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                                            | Type      | Properties                                                                   | Description                                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | --------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                                             | string    | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update | The record name.                                                                                                                                                                                                                                                             |
| SetupOwnerId                                     | reference | Create, Filter, Group, Nillable, Sort, Update                                | The setup owner ID.                                                                                                                                                                                                                                                          |
| wkcc\_\_EmployeeIndividualSyncDisabled\_\_c      | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update                     | If true, Employee and Individual data is not kept in sync after initial creation of the Employee record. If false, Employee and Individual data is kept in sync by pushing field changes from Employee to the corresponding fields in Individual. The default value is true. |
| wkcc\_\_LocationWellnessStagingBatchSize\_\_c    | double    | Create, Defaulted on create, Filter, Nillable, Sort, Update                  | The batch sized used when processing the location wellness staging records. This value must be between 1 and 200 or it will be ignored. The default is 200. Lower this value if the batch process encounters governor limit errors.                                          |
| wkcc\_\_LocationWellnessStagingScheduleMins\_\_c | double    | Create, Defaulted on create, Filter, Nillable, Sort, Update                  | The number of minutes used for scheduling and rescheduling the next run of the batch that processes the location wellness staging records. This number must be between 0 and 1440 or it will be ignored. The default is 5.                                                   |
| wkcc\_\_SendSurveyBatchSize\_\_c                 | double    | Create, Defaulted on create, Filter, Nillable, Sort, Update                  | The batch size used when sending surveys. This value must be between 1 and 5000 or it will be ignored. The default is 200. Lower this value if the batch process encounters governor limit errors.                                                                           |
