---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98646634baed1f7824ddc8db644ae8616c846f87998cf8d2b2b80bce4f46231f
title: wkdw__TransitionPlan__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-hr-sforce-api-objects-wkdw__transitionplan__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-hr-sforce-api-objects-wkdw__transitionplan__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86ae77c48d614433aada56cd3f3707f004b169f5a3f46b1770780cb37b66d3e8
products:
  - Work.com
---

# wkdw\_\_TransitionPlan\_\_c

Custom object for a transition plan that is associated with an employee user. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                               | Type      | Properties                                                                              | Description                                                                                                                                                           |
| ----------------------------------- | --------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LastActivityDate                    | date      | Filter, Group, Nillable, Sort                                                           | The date for when a user last did something related to the record.                                                                                                    |
| Name                                | string    | Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update            | The transition plan name.                                                                                                                                             |
| OwnerId                             | reference | Create, Defaulted on create, Filter, Group, Sort, Update                                | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran `create()`. This field is a polymorphic relationship field. |
| wkdw\_\_CompletedDate\_\_c          | dateTime  | Create, Filter, Nillable, Sort, Update                                                  | The date a transition plan is completed.                                                                                                                              |
| wkdw\_\_Description\_\_c            | string    | Create, Filter, Group, Nillable, Sort, Update                                           | Provides a description for the transition plan.                                                                                                                       |
| wkdw\_\_EffectiveDate\_\_c          | date      | Create, Filter, Group, Nillable, Sort, Update                                           | The effective date for the transition plan that is used to calculate the due date based on the task’s offset date.                                                    |
| wkdw\_\_Employee\_\_c               | reference | Create, Filter, Group, Nillable, Sort, Update                                           | The employee that is in a transition and is assigned the transition plan. This field is a relationship field.                                                         |
| wkdw\_\_Manager\_\_c                | reference | Create, Filter, Group, Nillable, Sort, Update                                           | This field is reserved for future use. This field is a relationship field.                                                                                            |
| wkdw\_\_Status\_\_c                 | picklist  | Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update | The status of the transition plan. Possible values are:<ul><li>`Completed`</li><li>`In Progress`</li><li>`Not Started`</li></ul>                                      |
| wkdw\_\_TransitionPlanTemplate\_\_c | reference | Create, Filter, Group, Nillable, Sort, Update                                           | A template that contains a set of tasks related to a specific transition which is assigned to employees. This field is a relationship field.                          |
| wkdw\_\_WelcomeText\_\_c            | textarea  | Create, Nillable, Update                                                                | The greeting users see when viewing a transition plan.                                                                                                                |
