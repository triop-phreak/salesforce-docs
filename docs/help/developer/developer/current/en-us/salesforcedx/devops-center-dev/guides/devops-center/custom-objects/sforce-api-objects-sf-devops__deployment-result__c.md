---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84bf925537aaf6f782bcf7774b86e8a4ea08d3d9ce11f351e0dbd7fc2e0d4794
title: Deployment Result (sf_devops__Deployment_Result__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__deployment-result__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__deployment-result__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eae194037313b4e76bcb7ce759302c02727353565a9cc1db9d4ab99b19098901
products:
  - Salesforce Platform
---

# Deployment Result (sf_devops__Deployment_Result__c)

Contains information from DevOps Center to the Heroku application about how to execute a metadata deployment to an environment, such as the Apex tests and test level. After the deployment completes, this object then stores information about the deployment, such as the deployment ID and completion date. See [How Promotions Work](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-promotions.md) for more information. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Autonumber, Defaulted on create, Filter, idLookup, Sort|Name of this Deployment Result record.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|ID of the user who owns this record. This field is a polymorphic relationship field. Relationship name: Owner. Relationship type: Lookup. Refers to: Group, User.|
|`sf_devops__Check_Deploy_Date__c`|dateTime|Create, Filter, Nillable, Sort, Update|Specifies the date and time that a validate-only deployment completed. DevOps Center uses this value to prompt the user when a validate-only deployment is about to expire.|
|`sf_devops__Check_Deploy_Status__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record that was used to perform the validate-only deployment. This field is a relationship field. Relationship name: sf_devops__Check_Deploy_Status__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Check_Deploy__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|DevOps Center sets this field to `true` to alert the Heroku application to perform a validate-only deployment. The default value is `false`.|
|`sf_devops__Completion_Date__c`|dateTime|Create, Filter, Nillable, Sort, Update|Date and time when the promotion of this Deployment Result completed.|
|`sf_devops__Deployment_Id__c`|string|Create, Filter, Group, Nillable, Sort, Update|ID of the deployment. The Heroku application sets this field after a successful deployment to the environment.|
|`sf_devops__Full_Deploy__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|DevOps Center sets this field to `true` to alert the Heroku application to deploy all of the metadata from the branch, rather than just the metadata components in the Deploy Component records. The default value is `false`.|
|`sf_devops__Number_Tests_Completed__c`|double|Create, Defaulted on create, Filter, Nillable, Sort, Update|Number of tests that completed as part of the deployment to the environment. The Heroku application sets this field after the deployment. DevOps Center uses this field to determine if a validate-only deployment is available for a subsequent quick deploy.|
|`sf_devops__Run_Tests__c`|textarea|Create, Nillable, Update|If the Test Level field is set to `RunSpecifiedTests`, this field contains the comma-separated list of Apex tests to run during the deployment.|
|`sf_devops__Status__c`|reference|Create, Filter, Group, Nillable, Sort, Update|Reference to the Async Operation Result record that was used for the associated promotion or quick deploy. This field is a relationship field. Relationship name: sf_devops__Status__r. Relationship type: Lookup. Refers to: sf_devops__Async_Operation_Result__c.|
|`sf_devops__Test_Level__c`|string|Create, Filter, Group, Nillable, Sort, Update|Specifies the level of Apex tests to run during the deployment. The Heroku application uses this field when it executes the deployment. Valid values are `NoTestRun`, `RunAllTestsInOrg`, `RunLocalTests`, or `RunSpecifiedTests`.|

**See Also**  


-   [*Metadata API Developer Guide*: deploy()](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm)
-   [Async Operation Result (sf_devops__Async_Operation_Result__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__async-operation-result__c.md)
-   [How Promotions Work](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-promotions.md)

