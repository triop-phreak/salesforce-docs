---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2577785bfbb66c000837579c5d6cbbffdf027bb4b5a8d7d0d9b5220efba44c0e
title: wkcc__CmdCtrLog__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-cmdctrlog__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-cmdctrlog__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a0251c4418213dfcb591a1f3ef80a5174edb6ec81ab3be13d316af4591d012
products:
  - Work.com
---

# wkcc\_\_CmdCtrLog\_\_c

Stores log messages (errors and exceptions) from Workplace Command Center and Wellness Check. Each log message contains information about the error, such as the originating Apex class, affected objects, logging level, user who executed the operation, and more. This object is available in orgs that have Work.com installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                     | Type      | Properties                                                         | Description                                                                                                                                                                                                            |
| ------------------------- | --------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LastReferencedDate        | dateTime  | Filter, Nillable, Sort                                             | The timestamp for when the current user last viewed a record related to this record.                                                                                                                                   |
| LastViewedDate            | dateTime  | Filter, Nillable, Sort                                             | The timestamp for when the current user last viewed this record. A null value can mean the record was only referenced and not viewed.                                                                                  |
| Name                      | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort            | The name of this log message.                                                                                                                                                                                          |
| OwnerId                   | reference | Create, Defaulted on create, Filter, Group, Sort, Update           | The ID of the user who currently owns this record. Default value is the user logged in to the API who ran create().                                                                                                    |
| wkcc\_\_ClassName\_\_c    | string    | Create, Filter, Group, Nillable, Sort, Update                      | Apex class from which the error originated.                                                                                                                                                                            |
| wkcc\_\_Level\_\_c        | picklist  | Create, Filter, Group, Nillable, Restricted picklist, Sort, Update | Logging level for the operation that caused the error.Possible values are:<ul><li>`DEBUG`</li><li>`ERROR`</li><li>`INFO`</li><li>`WARN`</li></ul>                                                                      |
| wkcc\_\_Message\_\_c      | textarea  | Create, Nillable, Update                                           | The error or exception. For example:`Update failed. First exception on row 0 with id 1315w0000TwPnAAk: first error: FIELD_CUSTOM_VALIDATION_EXCEPTION. Location error message 1 for updating the parent location: [].` |
| wkcc\_\_ObjectIdList\_\_c | textarea  | Create, Nillable, Update                                           | Comma-separated list of IDs for the standard and custom objects affected by the operation that caused the error. For example: `1315w0000TwPnAAk, 1315w0000TwQQAA0, 1315w0000TwQRAA0, 1315w0000TwREAAO`.                |
| wkcc\_\_ObjectName\_\_c   | string    | Create, Filter, Group, Nillable, Sort, Update                      | If the error was a result of a failed DML operation (insert, update, delete), then this field contains the object of the DML operation. For example: `Location`.                                                       |
| wkcc\_\_Package\_\_c      | string    | Create, Filter, Group, Nillable, Sort, Update                      | Reserved for future use.                                                                                                                                                                                               |
| wkcc\_\_ResponseJson\_\_c | textarea  | Create, Nillable, Update                                           | Reserved for future use.                                                                                                                                                                                               |
| wkcc\_\_StackTrace\_\_c   | textarea  | Create, Nillable, Update                                           | Reserved for future use.                                                                                                                                                                                               |
| wkcc\_\_User\_\_c         | reference | Create, Filter, Group, Nillable, Sort, Update                      | User who initiated the operation that caused the error.                                                                                                                                                                |

**See Also**

- [Understand Logging](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-understand-logging.md)
