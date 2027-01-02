---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330e02e9b63b5ad249b83bde83dc2f28316166de50845640788d104d3b8060fb
title: VCS Synch State (sf_devops__Vcs_Synch_State__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__vcs-synch-state__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__vcs-synch-state__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16773a502456c54b94f7a2ec3fe8ece5943bd512b5820355fda453a4835f7670
products:
  - Salesforce Platform
---

# VCS Synch State (sf_devops__Vcs_Synch_State__c)

Represents the synchronization state between DevOps Center and the source (version) control system. DevOps Center uses this object to track all synchronization events to ensure that DevOps Center is working with the latest version of the code in the source control repository. This object is available in all orgs that have DevOps Center package version 8.2 and later. Available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of the synchronization state.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|Not used by DevOps Center. Relationship name: Owner. Refers to: Group, User.|
|`sf_devops__Project__c`|reference|Create, Filter, Group, Sort, Update|Reference to a DevOps Center project that this state belongs to. This field is a relationship field. Relationship name: sf_devops__Project__r. Refers to: sf_devops__Project__c.|
|`sf_devops__Synch_Name__c`|string|Create, Filter, Group, Sort, Update|Name of the sychronization state used for logging.|

