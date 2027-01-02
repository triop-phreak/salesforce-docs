---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b02584c01dbdbf0ff78813721f7549712789c5f6c8043464da4661d3c0bd5de
title: wkdw__ArticleToFlowLink__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkdw__articletoflowlink__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkdw__articletoflowlink__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d092b0b8d024f5b3d2f631b0351f75ea24c5ebc133d5c2b9bf4f1cb4c8cc5510
products:
  - Work.com
---

# wkdw\_\_ArticleToFlowLink\_\_c

Create new custom object in order to let customer configure which flows will be invocable from Knowledge Article page in community. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                      | Type      | Properties                                               | Description                                                                                                                                                      |
| -------------------------- | --------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LastReferencedDate         | dateTime  | Filter, Nillable, Sort                                   | The timestamp for when the current user last viewed a record related to this record.                                                                             |
| LastViewedDate             | dateTime  | Filter, Nillable, Sort                                   | The timestamp for when the current user last viewed this record. A null value can mean that the record was only referenced and not viewed.                       |
| Name                       | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort  | Name of the article flow link record.                                                                                                                            |
| OwnerId                    | reference | Create, Defaulted on create, Filter, Group, Sort, Update | The ID of the user who currently owns this record. The default value is the user logged in to the API who ran create().This is a polymorphic relationship field. |
| wkdw\_\_ArticleNumber\_\_c | string    | Create, Filter, Group, Sort, Update                      | Knowledge Article Number that contains the flow link.                                                                                                            |
| wkdw\_\_FlowAPIName\_\_c   | string    | Create, Filter, Group, Sort, Update                      | API name of the flow link that is on an article page.                                                                                                            |
| wkdw\_\_IsActive\_\_c      | boolean   | Create, Defaulted on create, Filter, Group, Sort, Update | Indicates if the flow button is visible on an article page.The default value is 'true'.                                                                          |
| wkdw\_\_Label\_\_c         | string    | Create, Filter, Group, Nillable, Sort, Update            | Label for the button that triggers a flow on an article page.                                                                                                    |
