---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b252e69548b825a37b00d7a561e27d19c4c2fa4f1abd2f6a190ca7f344fe2fb
title: Deploy Component (sf_devops__Deploy_Component__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__deploy-component__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deploy-component__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82f20a4db11867addd105ca1b5cd94092793e0737a74719aa3151f80a3ea4187
products:
  - Salesforce Platform
---

# Deploy Component (sf_devops__Deploy_Component__c)

Stores the aggregated set of metadata components that must be deployed as part of a promotion. Includes the metadata components of all the work items associated with the promotion. The Deploy Component object is a child of Deployment Result. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Deploy Component record.|
|`sf_devops__Deployment_Result__c`|reference|Create, Filter, Group, Sort|Reference to the parent Deployment Result of this component. This field is a relationship field. Relationship name: sf_devops__Deployment_Result__r. Relationship type: Master-detail. Refers to: sf_devops__Deployment_Result__c.|
|`sf_devops__File_Path__c`|string|Create, Filter, Group, Nillable, Sort, Update|Full pathname of the `-meta.xml` source file for this component. The Heroku application uses this field to determine if the `.forceignore` file on the branch references the component. If it does, this component is ignored during the deployment to the environment.|
|`sf_devops__Force_Ignored__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|Set to `true` by the Heroku application when the component wasn’t deployed to the environment because it matched a `.forceignore` rule. The default value is `false`.|
|`sf_devops__Operation__c`|string|Create, Filter, Group, Sort, Update|Specifies the operation, either `UPSERT` or `DELETE`.|
|`sf_devops__Source_Component__c`|string|Create, Filter, Group, Sort, Update|Type and name of this metadata component.|

**See Also**  


-   [Deployment Result (sf_devops__Deployment_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deployment-result__c.md)

