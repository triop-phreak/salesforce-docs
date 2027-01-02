---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d32af368f461b91208d51de4286ac582c828f2ab7cd14310483b0bcc4879399e
title: Hidden Remote Change (sf_devops__Hidden_Remote_Change__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__hidden-remote-change__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__hidden-remote-change__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70c6c3a5e683260eb798ba1f455ff4d6a78c58c74dd507cc8ebdcbcc89d667d3
products:
  - Salesforce Platform
---

# Hidden Remote Change (sf_devops__Hidden_Remote_Change__c)

Used to hide a Remote Change record from a work item. A sample use case is when a feature branch associated with the work item has a `.forceignore` file that excludes the metadata represented by the Remote Change record. See [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-workitem.md) for more information. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Hidden Remote Change record.|
|`sf_devops__Hidden_by_Force_Ignore__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|If `true`, specifies that this Remote Change is hidden from the work item because it matched a `.forceignore` rule. The default value is `false`.|
|`sf_devops__Remote_Change__c`|reference|Create, Filter, Group, Sort|Reference to the Remote Change record that’s hidden. This field is a relationship field. Relationship name: sf_devops__Remote_Change__r. Relationship type: Master-detail. Refers to: sf_devops__Remote_Change__c.|
|`sf_devops__Work_Item__c`|reference|Create, Filter, Group, Sort|Reference to the work item that can’t see the Remote Change record because it’s hidden. This field is a relationship field. Relationship name: sf_devops__Work_Item__r. Relationship type: Master-detail. Refers to: sf_devops__Work_Item__c.|

**See Also**  


-   [Work Item (sf_devops__Work_Item__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item__c.md)
-   [Remote Change (sf_devops__Remote_Change__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__remote-change__c.md)

