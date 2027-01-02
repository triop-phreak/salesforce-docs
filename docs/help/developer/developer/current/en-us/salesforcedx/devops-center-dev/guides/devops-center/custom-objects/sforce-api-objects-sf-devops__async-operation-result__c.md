---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49f0fc8f03f698eb922d303dfcb9dbf4536458fe8641c62817488d2ac4f6b0ae
title: Async Operation Result (sf_devops__Async_Operation_Result__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__async-operation-result__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d4951cc79642501e486a56b57300cbec728233c2a1645986565ab108822a9fe
products:
  - Salesforce Platform
---

# Async Operation Result (sf_devops__Async_Operation_Result__c)

Represents the communication bridge between the Heroku app and DevOps Center. DevOps Center creates an instance of Async Operation Result when it delegates certain asynchronous operations to the Heroku app. These operations include merging branches in the source control repository (also called version control system, or VCS) and deploying metadata to environments. This object is available in orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of the Async Operation Result record.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|ID of the user who owns this record. This field is a polymorphic relationship field. Relationship name: Owner. Relationship type: Lookup. Refers to: Group, User.|
|`sf_devops__Dependent_Records__c`|textarea|Create, Nillable, Update|JSON representation of all the related object records that must be updated as a result of this asynchronous operation.|
|`sf_devops__Error_Details__c`|textarea|Create, Nillable, Update|If the remote operation encounters an error, this field contains the stack trace from the Heroku app.|
|`sf_devops__In_Terminal_State__c`|boolean|Defaulted on create, Filter, Group, Sort|If `true`, indicates that this async operation is in a terminal state. If `false`, the operation is in progress. This field is a calculated field.|
|`sf_devops__Log_Id__c`|string|Create, Filter, Group, Sort, Update|Unique ID for this remote operation. Used internally by Salesforce to tie together various logging systems when investigating customer cases.|
|`sf_devops__Message__c`|string|Create, Filter, Group, Nillable, Sort, Update|Status message that’s displayed in DevOps Center as the remote operation progresses.|
|`sf_devops__Operation__c`|string|Create, Filter, Group, Sort, Update|Type of remote operation that this record is being used in.|
|`sf_devops__Remote_Commands__c`|textarea|Create, Nillable, Update|List of remote commands that were executed as part of this remote operation. Includes `git` and `sf` (Salesforce CLI) commands.|
|`sf_devops__Status__c`|picklist|Create, Defaulted on create, Filter, Group, Sort, Update|Status of the remote operation. Possible values are `Completed`, `Error`, `Ignored`, or `In Progress`. The default value is `In Progress`.|

**See Also**  


-   [How DevOps Center Uses Asynchronous Operations](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-asynch.md)

