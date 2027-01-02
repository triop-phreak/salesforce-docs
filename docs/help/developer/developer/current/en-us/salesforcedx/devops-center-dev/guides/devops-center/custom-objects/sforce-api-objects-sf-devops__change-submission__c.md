---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a77d9013b74710e3893e163b944300c11187eb13f8f047601ba8a046e71cdb32
title: Change Submission (sf_devops__Change_Submission__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__change-submission__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-submission__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08bab2913d4d2282aa911b628269b0c7e715b04d1f798eb0bf4e76080e9eaa94
products:
  - Salesforce Platform
---

# Change Submission (sf_devops__Change_Submission__c)

Represents a change that was submitted (committed) to the work item feature branch. The change includes relevant metadata files. This object is available in all orgs that have DevOps Center installed.

The commit can occur in one of these ways:

-   A user clicked **Commit Changes** in a work item within DevOps Center.
-   A user committed the change outside of DevOps Center, such as through the GitHub UI, and DevOps Center detects the event.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Change Submission record.|
|`sf_devops__Comment__c`|textarea|Create, Nillable, Update|The commit message that the user entered.|
|`sf_devops__Creation_Result__c`|reference|Create, Filter, Group, Nillable, Sort, Update|When the commit comes from a user using DevOps Center, this field references the Async Operation Result record that was used for the commit. This field is a relationship field. Relationship name: sf_devops__Creation_Result__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Inspection_Result__c`|reference|Create, Filter, Group, Nillable, Sort, Update|When the commit comes from outside DevOps Center, this field references the Async Operation Result record that was used when DevOps Center detected the commit. DevOps Center must inspect the commit to determine the relevant metadata components. This field is a relationship field. Relationship name: sf_devops__Inspection_Result__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Remote_Reference__c`|string|Create, Filter, Group, Nillable, Sort, Update|Unique ID of the feature branch before the commit. In GitHub, this ID is called a SHA. DevOps Center uses this ID when the Inspection Result field contains an error and DevOps Center must inspect the commit again.|
|`sf_devops__Repository__c`|reference|Create, Filter, Group, Sort|Reference to the repository in which the commit is made. This field is a relationship field. Relationship name: sf_devops__Repository__r. Relationship type: Master-detail. Refers to: sf_devops__Repository__c.|
|`sf_devops__Submitted_By_Name__c`|string|Create, Filter, Group, Nillable, Sort, Update|Name of the user that performed the commit when it was initiated outside of DevOps Center.|
|`sf_devops__Submitted_By__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the user that performed the commit when it was initiated in DevOps Center. This field is a relationship field. Relationship name: sf_devops__Submitted_By__r. Relationship type: Lookup. Refers to: User.|
|`sf_devops__Submitted_On__c`|dateTime|Create, Filter, Sort, Update|Date and time of the commit.|
|`sf_devops__Work_Item__c`|reference|Create, Filter, Group, Sort, Update|Reference to the work item that the commit is associated with. This work item owns the feature branch. This field is a relationship field. Relationship name: sf_devops__Work_Item__r. Relationship type: Lookup. Refers to: sf_devops__Work_Item__c.|

**See Also**  


-   [Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.md)
-   [Repository (sf_devops__Repository__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__repository__c.md)
-   [Work Item (sf_devops__Work_Item__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item__c.md)

