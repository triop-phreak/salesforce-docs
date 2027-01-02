---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5b12caf54e89d09eaf8a45d849b90cd6a2966a0c4e52a6ad1b114b9e873d8e4
title: Change Bundle (sf_devops__Change_Bundle__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__change-bundle__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-bundle__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09fc660f789a9c6bb40b04d3e0466490e1465b11f3e9030148ef806a15e89a67
products:
  - Salesforce Platform
---

# Change Bundle (sf_devops__Change_Bundle__c)

A collection of Work Item records that are promoted as a single unit to the next pipeline stage. This collection helps ensure a consistent merge and deployment of the metadata as it moves through the release pipeline. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of the Change Bundle record.|
|`sf_devops__Project__c`|reference|Create, Filter, Group, Sort|A reference to the project in which this change bundle lives. This field is a relationship field. Relationship name: sf_devops__Project__r. Relationship type: Master-detail. Refers to: sf_devops__Project__c.|
|`sf_devops__Version_Name__c`|string|Create, Filter, Group, Sort, Update|Unique name of this bundle within the project.|

**See Also**  


-   [Project (sf_devops__Project__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__project__c.md)

