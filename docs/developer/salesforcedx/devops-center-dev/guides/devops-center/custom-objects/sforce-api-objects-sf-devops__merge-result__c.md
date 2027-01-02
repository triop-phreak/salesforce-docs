---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a72b4fa2894a60f1c130c1a853e3484f95ff8d2c120285232baf73c8321b025e
title: Merge Result (sf_devops__Merge_Result__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__merge-result__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__merge-result__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4580aee8633ddd3ae5c9572795e42dfa7368c668b346ab88eb2adcde0def3db1
products:
  - Salesforce Platform
---

# Merge Result (sf_devops__Merge_Result__c)

Contains information from DevOps Center to the Heroku application about the source control branch to merge as part of a promotion. When the merge completes, this object then stores information about the merge, such as the ID of the merge and when it happened. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Merge Result record.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|ID of the user who owns this record. This field is a polymorphic relationship field. Relationship name: Owner. Relationship type: Lookup. Refers to: Group, User.|
|`sf_devops__Merge_Date__c`|dateTime|Create, Filter, Nillable, Sort, Update|Date and time that the merge happened.|
|`sf_devops__Previous_Remote_Reference__c`|string|Create, Filter, Group, Nillable, Sort, Update|Unique ID of the branch before the merge. In GitHub, this ID is called the HEAD SHA.|
|`sf_devops__Remote_Reference__c`|string|Create, Filter, Group, Nillable, Sort, Update|Unique ID of this merge. In GitHub, this ID is called the SHA.|
|`sf_devops__Source_Branch_Name__c`|string|Create, Filter, Group, Sort, Update|Name of the branch that’s being merged.|
|`sf_devops__Target_Branch_Name__c`|string|Create, Filter, Group, Sort, Update|Name of the branch into which the source branch is being merged.|

