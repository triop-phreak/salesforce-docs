---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 897dfb143bd4bed6bc685c58f9149ca9cc9d7290ffb79c164c1c1842a941af7d
title: wkcc__TriggerSettings__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkcc__triggersettings__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkcc__triggersettings__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52601df19c6d6ec06ed772ba56d08a299e78a3db37be908368b4ed669b9fe0e4
products:
  - Work.com
---

# wkcc\_\_TriggerSettings\_\_c

Represents the current state of data triggers for Employee, Location, and other Work.com related objects. This object is available in orgs that have Work.com installed.

Use wkcc\_\_TargetSettings\_\_c records to enable or disable these triggers.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                                | Type      | Properties                                                         | Description                                                                                                        |
| ------------------------------------ | --------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| Name                                 | string    | Create, Defaulted on create, Filter, Group, idLookup, Sort, Update | The API name of the trigger. Names are formatted as `b2w_<object name>Trigger`, for example `b2w_EmployeeTrigger`. |
| SetupOwnerId                         | reference | Create, Filter, Group, Nillable, Sort, Update                      | The setup owner ID.                                                                                                |
| wkcc\_\_IsAfterDeleteDisabled\_\_c   | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the after-delete trigger is disabled. The default value is false.                                         |
| wkcc\_\_IsAfterInsertDisabled\_\_c   | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the after-insert trigger is disabled. The default value is false.                                         |
| wkcc\_\_IsAfterUndeleteDisabled\_\_c | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the after-undelete trigger is disabled. The default value is false.                                       |
| wkcc\_\_IsAfterUpdateDisabled\_\_c   | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the after-update trigger is disabled. The default value is false.                                         |
| wkcc\_\_IsBeforeDeleteDisabled\_\_c  | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the before-delete trigger is disabled. The default value is false.                                        |
| wkcc\_\_IsBeforeInsertDisabled\_\_c  | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the before-insert trigger is disabled. The default value is false.                                        |
| wkcc\_\_IsBeforeUpdateDisabled\_\_c  | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, the before-update trigger is disabled. The default value is false.                                        |
| wkcc\_\_IsDisabled\_\_c              | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update           | If true, all Work.com triggers for the object are disabled. The default value is false.                            |

**See Also**

- [Command Center Data Triggers](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-data-triggers.md)
