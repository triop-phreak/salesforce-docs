---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63c353adc3d910b842f3b64e0f2a7f4ebc6d2ce0a5e090cf82e3bb452e41a6ba
title: Object Activity (sf_devops__Object_Activity__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__object-activity__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__object-activity__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd2a403de1a10af1a142119b2293dc9f1e653fa473a88c9b04000556e914cf2d
products:
  - Salesforce Platform
---

# Object Activity (sf_devops__Object_Activity__c)

Represents an activity by one of the DevOps Center custom objects. Object Activity records determine the items that are listed in the Activity Histories of work items and pipelines. When DevOps Center performs an operation, it creates an activity record and inserts it in the appropriate user interface view; each activity references the associated custom object. For example, when a user promotes a work item, DevOps Center inserts a promotion initiation activity in the work item Activity History; the activity references the Work Item and Pipeline Stage objects. When the promotion terminates, DevOps Center inserts a second activity that references the same two objects and Async Operation Result. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Object Activity record.|
|`sf_devops__Activity_Date__c`|dateTime|Create, Filter, Sort, Update|Date and time that the activity occurred.|
|`sf_devops__Activity_Type__c`|string|Create, Filter, Group, Sort, Update|Type of activity that was performed.|
|`sf_devops__Change_Submission__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Change Submission record that was associated with this activity. This field is a relationship field. Relationship name: sf_devops__Change_Submission__r. Relationship type: Lookup. Refers to: sf_devops__Change_Submission__c.|
|`sf_devops__Environment__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Environment record that was associated with this activity. This field is a relationship field. Relationship name: sf_devops__Environment__r. Relationship type: Lookup. Refers to: sf_devops__Environment__c.|
|`sf_devops__Hidden__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|If `true`, this activity is for internal bookkeeping only, and DevOps Center doesn’t include it in the Activity History views. The default value is `false`.|
|`sf_devops__Operation_Result__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record that was associated with this activity. This field is a relationship field. Relationship name: sf_devops__Operation_Result__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Parent_Activity__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the parent activity, if the parent activity triggered this activity. For example, the promotion of a change bundle triggers child activities that represent all the work items in the change bundle that were promoted. This field is a relationship field. Relationship name: sf_devops__Parent_Activity__r. Relationship type: Lookup. Refers to: sf_devops__Object_Activity__c.|
|`sf_devops__Pipeline__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Pipeline record that’s associated with this activity. This field is a relationship field. Relationship name: sf_devops__Pipeline__r. Relationship type: Lookup. Refers to: sf_devops__Pipeline__c.|
|`sf_devops__Project__c`|reference|Create, Filter, Group, Sort|Reference to the parent project that this activity is in. This field is a relationship field. Relationship name: sf_devops__Project__r. Relationship type: Master-detail. Refers to: sf_devops__Project__c.|
|`sf_devops__Summary__c`|string|Create, Filter, Group, Sort, Update|Summary displayed in the Activities History view for this activity.|
|`sf_devops__Target_Pipeline_Stage__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Pipeline Stage record that’s associated with this activity. This field is a relationship field. Relationship name: sf_devops__Target_Pipeline_Stage__r. Relationship type: Lookup. Refers to: sf_devops__Pipeline_Stage__c.|
|`sf_devops__Work_Item__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Work Item record that’s associated with this activity. This field is a relationship field. Relationship name: sf_devops__Work_Item__r. Relationship type: Lookup. Refers to: sf_devops__Work_Item__c.|

**See Also**  


-   [Pipeline (sf_devops__Pipeline__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__pipeline__c.md)
-   [Pipeline Stage (sf_devops__Pipeline_Stage__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__pipeline-stage__c.md)
-   [Work Item (sf_devops__Work_Item__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item__c.md)
-   [Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.md)
-   [Change Submission (sf_devops__Change_Submission__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-submission__c.md)

