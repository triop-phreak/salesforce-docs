---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42bd1a8e2aa8463810d54a2d1497c6650306ed9159b6df83ed58ddb118353ce2
title: Pipeline (sf_devops__Pipeline__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__pipeline__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__pipeline__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff1136dd44a07cafea401038e3edaa3ca3ace7ec029cf2ee986b371259b9738
products:
  - Salesforce Platform
---

# Pipeline (sf_devops__Pipeline__c)

Represents a collection of Pipeline Stage records that together make up the DevOps Center release pipeline in a project. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update|Name of this Pipeline record.|
|`sf_devops__Activated__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|If `true`, the admin has clicked Activate for the pipeline in DevOps Center and users can start promoting work items. If `false`, the admin is still building the pipeline. The default value is `false`.|
|`sf_devops__Project__c`|reference|Create, Filter, Group, Sort|Reference to the parent project of this pipeline. This field is a relationship field. Relationship name: sf_devops__Project__r. Relationship type: Master-detail. Refers to: sf_devops__Project__c.|

**See Also**  


-   [Pipeline Stage (sf_devops__Pipeline_Stage__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__pipeline-stage__c.md)
-   [Project (sf_devops__Project__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__project__c.md)

