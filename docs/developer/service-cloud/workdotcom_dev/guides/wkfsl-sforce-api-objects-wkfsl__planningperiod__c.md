---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62262b0c00dc3c14636188d109d7441ea0a93fefb0884e806c77122f2e3b7a00
title: wkfsl__PlanningPeriod__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkfsl-sforce-api-objects-wkfsl__planningperiod__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-sforce-api-objects-wkfsl__planningperiod__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e07000db27f1ab7f4017e019d7343a6ff93ae949807fe149728afff6cf18a49
products:
  - Work.com
---

# wkfsl\_\_PlanningPeriod\_\_c

This object has been deprecated in Shift Management managed package version 3.0. Use the wkfsl\_\_Facility_Plan\_\_c object to manage requests for employee availability and set a response due date in version 3.0 and later. This object is installed as a part of the Shift Management managed package. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                        | Type          | Properties                                                                   | Description                                                                                                                                                                                        |
| ---------------------------- | ------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                         | string        | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update | The name of this planning period.                                                                                                                                                                  |
| OwnerId                      | reference     | Create, Defaulted on create, Filter, Group, Sort, Update                     | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran create().                                                                                |
| wkfsl\_\_State\_\_c          | double        | Create, Filter, Nillable, Sort, Update                                       | This field is reserved for future use.                                                                                                                                                             |
| wkfsl\_\_Trigger_Date\_\_c   | date          | Create, Filter, Group, Nillable, Sort, Update                                | This field is reserved for future use.                                                                                                                                                             |
| wkfsl\_\_Weekdays\_\_c       | multipicklist | Create, Filter, Nillable, Restricted picklist, Update                        | The weekdays selected by the planner.Possible values are: <ul><li>`Monday`</li><li>`Tuesday`</li><li>`Wednesday`</li><li>`Thursday`</li><li>`Friday`</li><li>`Saturday`</li><li>`Sunday`</li></ul> |
| wkfsl\_\_completionDate\_\_c | date          | Create, Filter, Group, Nillable, Sort, Update                                | The date by which the employee submits availability. After this date, the system assumes that the employee is unavailable.                                                                         |
| wkfsl\_\_endDate\_\_c        | date          | Create, Filter, Group, Nillable, Sort, Update                                | The planning period end date.                                                                                                                                                                      |
| wkfsl\_\_startDate\_\_c      | date          | Create, Filter, Group, Nillable, Sort, Update                                | The planning period start date.                                                                                                                                                                    |
