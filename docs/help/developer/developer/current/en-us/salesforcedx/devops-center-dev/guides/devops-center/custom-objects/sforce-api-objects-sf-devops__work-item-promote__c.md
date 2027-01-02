---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b957e99db7ebb47431a901bf3e79eeabdaeb4da2d4a4c23e80a2bb1dad056a84
title: Work Item Promote (sf_devops__Work_Item_Promote__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__work-item-promote__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item-promote__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 939ede009a30d73af63edabf0840e2d93c2cdd45ca113a0667ed7d0fc7fd949e
products:
  - Salesforce Platform
---

# Work Item Promote (sf_devops__Work_Item_Promote__c)

Represents the unbundled promotion of a work item to the next stage in a pipeline. See [Unbundled Promotions: A Deeper Look](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-promotions-unbundled.md) for more information. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Work Item Promote record.|
|`sf_devops__Deployment_Result__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Deploy Result record that DevOps Center used to control the deployment of the work item. This field is a relationship field. Relationship name: sf_devops__Deployment_Result__r. Relationship type: Lookup. Refers to: sf_devops__Deployment_Result__c.|
|`sf_devops__Merge_Result__c`|reference|Create, Filter, Group, Sort, Update|Reference to the Merge Result record that DevOps Center used to control how the feature branch associated with the work item was merged as part of the promotion. This field is a relationship field. Relationship name: sf_devops__Merge_Result__r. Relationship type: Lookup. Refers to: sf_devops__Merge_Result__c.|
|`sf_devops__Pipeline_Stage__c`|reference|Create, Filter, Group, Sort|Reference to the pipeline stage that the work item was promoted to. This field is a relationship field. Relationship name: sf_devops__Pipeline_Stage__r. Relationship type: Master-detail. Refers to: sf_devops__Pipeline_Stage__c.|
|`sf_devops__Rebase_Status__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record associated with a potential remote rebase operation. After DevOps Center performs an unbundled promotion of a work item, it checks whether another unbundled promotion is pending. If there is, DevOps Center must rebase the feature branch of the original work item to the branch in the next stage of the pipeline. This field references the Async Operation Result that’s doing this work. This field is a relationship field. Relationship name: sf_devops__Rebase_Status__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Status__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record associated with the remote operation of promoting this work item. This field is a relationship field. Relationship name: sf_devops__Status__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Work_Item__c`|reference|Create, Filter, Group, Sort|Reference to the work item that was promoted. This field is a relationship field. Relationship name: sf_devops__Work_Item__r. Relationship type: Master-detail. Refers to: sf_devops__Work_Item__c.|

**See Also**  


-   [Deployment Result (sf_devops__Deployment_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deployment-result__c.md)
-   [Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.md)
-   [Merge Result (sf_devops__Merge_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__merge-result__c.md)
-   [Pipeline Stage (sf_devops__Pipeline_Stage__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__pipeline-stage__c.md)
-   [Work Item (sf_devops__Work_Item__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__work-item__c.md)

