---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53d747b90f67bc6f5904b50f03167dea61241b999fbf07bf71c2f361b289fdb0
title: Project (sf_devops__Project__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__project__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__project__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b668e6f3d11732dadf52dfbe85c7ff0550db4d570db11d1bdf21289a4945d76
products:
  - Salesforce Platform
---

# Project (sf_devops__Project__c)

Represents the parent of all DevOps Center custom objects. See [Understand the DevOps Center Data Model](https://developer.salesforce.com/docs/platform/devops-center-dev/devops-center-dev-datamodel.md) for more information. This object is available in all orgs that have DevOps Center installed.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`Name`|string|Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update|Name of this Project record.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|ID of the user who owns this record. This field is a polymorphic relationship field. Relationship name: Owner. Relationship type: Lookup. Refers to: Group, User.|
|`sf_devops__Description__c`|string|Create, Filter, Group, Nillable, Sort, Update|Description of the project. DevOps Center uses this field only to display the description in the UI.|
|`sf_devops__Hidden__c`|boolean|Create, Defaulted on create, Filter, Group, Sort, Update|If `true`, this project doesn’t show up in the DevOps Center list of projects. The default value is `false`.|
|`sf_devops__Package_Directories__c`|textarea|Create, Nillable, Update|List of filepaths that DevOps Center uses when inspecting feature branches for metadata. DevOps Center first loads the list from the `sfdx-project.json` file when the admin creates the Salesforce DX project. DevOps Center subsequently updates the list whenever the `sfdx-project.json` file changes on the branch associated with the final pipeline stage.|
|`sf_devops__Platform_Repository__c`|reference|Create, Filter, Group, Sort, Update|Reference to the project’s source control repository. This field is a relationship field. Relationship name: sf_devops__Platform_Repository__r. Relationship type: Lookup. Refers to: sf_devops__Repository__c.|

**See Also**  


-   [Repository (sf_devops__Repository__c)](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__repository__c.md)

