---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d493193a687185194eb36fc48a5c67545e90c43f42a04bc34e263cf977bc82
title: VCS (sf_devops__Vcs__c)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/custom-objects/sforce-api-objects-sf-devops__vcs__c.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/sforce-api-objects-sf-devops__vcs__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef7fe0ba4bb60cc9111921ca5114ef4cb64444b7a7e38562ad121dff96b3f500
products:
  - Salesforce Platform
---

# VCS (sf_devops__Vcs__c)

Represents a supported source (version) control system. This object is available in all orgs that have DevOps Center package version 8.2 and later. Available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

|Field|Type|Properties|Description|
|-----|----|----------|-----------|
|`LastReferencedDate`|dateTime|Filter, Nillable, Sort|Not used by DevOps Center.|
|`LastViewedDate`|dateTime|Filter, Nillable, Sort|Not used by DevOps Center.|
|`Name`|string|Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update|Name of the source control system.|
|`OwnerId`|reference|Create, Defaulted on create, Filter, Group, Sort, Update|Not used by DevOps Center. Relationship name: Owner. Refers to: Group, User.|
|`sf_devops__Base_URL__c`|url|Create, Filter, Group, Sort, Update|Base URL for the source control system, for example, `https://github.com`.|
|`sf_devops__Named_Credential__c`|string|Create, Filter, Group, Sort, Update|The developer (API) name of the named credential used to access this source control system.|
|`sf_devops__Service_Provider__c`|string|Create, Filter, Group, Sort, Update|Name of the provider for this source control system. This field must reference an existing developer (API) name for a Service Provider CMT that implements the Vcs Provider interface.|

