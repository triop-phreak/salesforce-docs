---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3287c5bd485eae48acfa99856fe9eb621554a86ed2f71c0410e128737af32919
title: Change Bundle Install (sf_devops__Change_Bundle_Install__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__change-bundle-install__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-bundle-install__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be79c0ceefb77f68524398c00dbf0bd5a755de0b1a7c24eb4b983f515b57db59
products:
  - Salesforce Platform
---

# Change Bundle Install (sf_devops__Change_Bundle_Install__c)

Represents the deployment of the metadata components associated with a change bundle into an environment. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Change Bundle Install record.|
|`sf_devops__Change_Bundle__c`|reference|Create, Filter, Group, Sort|Reference to the Change Bundle record that’s being deployed. This field is a relationship field. Relationship name: sf_devops__Change_Bundle__r. Relationship type: Master-detail. Refers to: sf_devops__Change_Bundle__c.|
|`sf_devops__Deployment_Result__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Deployment Result record that controls the metadata deployment associated with this record. This field is a relationship field. Relationship name: sf_devops__Deployment_Result__r. Relationship type: Lookup. Refers to: sf_devops__Deployment_Result__c.|
|`sf_devops__Environment__c`|reference|Create, Filter, Group, Sort, Update|Reference to the environment in which the change bundle is being deployed. This field is a relationship field. Relationship name: sf_devops__Environment__r. Relationship type: Lookup. Refers to: sf_devops__Environment__c.|
|`sf_devops__Merge_Result__c`|reference|Create, Filter, Group, Sort, Update|Reference to the Merge Result record that lists the source control branches that were merged as part of this deployment. This field is a relationship field. Relationship name: sf_devops__Merge_Result__r. Relationship type: Lookup. Refers to: sf_devops__Merge_Result__c.|
|`sf_devops__Status__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record that’s associated with this record. This field is a relationship field. Relationship name: sf_devops__Status__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|

**See Also**  


-   [Change Bundle (sf_devops__Change_Bundle__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__change-bundle__c.md)
-   [Deployment Result (sf_devops__Deployment_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deployment-result__c.md)
-   [Environment (sf_devops__Environment__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__environment__c.md)
-   [Merge Result (sf_devops__Merge_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__merge-result__c.md)
-   [Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.md)

