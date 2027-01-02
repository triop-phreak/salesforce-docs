---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3140ec3ce0f6e2f435f8c9fff8bada57f1fa998faa0e2f04deb70049ece17df7
title: Remote Change (sf_devops__Remote_Change__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__remote-change__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__remote-change__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0547b8724d989cc99a0c84d02f9e25e8c56a872a6a8aba22585e03edc81e4980
products:
  - Salesforce Platform
---

# Remote Change (sf_devops__Remote_Change__c)

Represents a change to an environment that’s connected to DevOps Center. In particular, a Remote Change record represents an accumulation of operations on a particular piece of metadata. DevOps Center presents this change to the user so they can pull it into their work item and commit it to the associated feature branch. See [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-workitem.md) for more information. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Remote Change record.|
|`sf_devops__Change_Submission__c`|reference|Create, Filter, Group, Nillable, Sort, Update|If this remote change has already been committed to the feature branch, this field contains a reference to the associated Change Submission record. This field is a relationship field. Relationship name: sf_devops__Change_Submission__r. Relationship type: Lookup. Refers to: sf_devops__Change_Submission__c.|
|`sf_devops__Environment__c`|reference|Create, Filter, Group, Sort|Reference to the environment that this remote change is associated with. This field is a relationship field. Relationship name: sf_devops__Environment__r. Relationship type: Master-detail. Refers to: sf_devops__Environment__c.|
|`sf_devops__Member_Name__c`|string|Create, Filter, Group, Sort, Update|Name of the metadata component that this remote change represents.|
|`sf_devops__Member_Type__c`|string|Create, Filter, Group, Sort, Update|Metadata type that this remote change represents.|
|`sf_devops__Remote_Change_By__c`|string|Create, Filter, Group, Sort, Update|Username of the user who made the metadata change in the environment.|
|`sf_devops__Remote_Change_On__c`|dateTime|Create, Filter, Sort, Update|Date and time when the metadata change was made.|
|`sf_devops__Remote_Change_Type__c`|picklist|Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update|How the metadata was changed. Possible values are `ADD`, `CHANGE`, `MANUAL`, `REMOVE`, or `RENAME`. The default value is `ADD`.|
|`sf_devops__Source_Component__c`|string|Filter, Nillable, Sort|Combination of the Member Type and Member Name fields. This field is a calculated field.|

**See Also**  


-   [How DevOps Center Keeps Track of User Changes](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-workitem.md)
-   [Change Submission (sf_devops__Change_Submission__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-submission__c.md)
-   [Environment (sf_devops__Environment__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__environment__c.md)

