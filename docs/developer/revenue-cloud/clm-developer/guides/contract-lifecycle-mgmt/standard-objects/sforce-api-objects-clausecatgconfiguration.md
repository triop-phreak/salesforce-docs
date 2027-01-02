---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 641a615b2263a6e897c69fb68803b1a4fed35018128b7405c64d3c8cd77a36b5
title: ClauseCatgConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-clausecatgconfiguration.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-clausecatgconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6495b2777ac5d16ae0db3a9bb1795432373bb7f878c37186cadfc9e30551441c
products:
  - Salesforce Contracts
---

# ClauseCatgConfiguration

Represents the configuration about the clause category that can be used in a response document by the user.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Org must have ClauseManagement platform license enabled. Users must have the ClauseManagementAddOn license to access this object.

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description about the clause category configuration.

### MasterLabel

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The name of the clause library category used in the configuration.

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the usage of the clause category.

Possible values are `ContractClauseCategory`—Contract Clause Category or `DisclosureCategory`—Disclosure Category.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ClauseCatgConfigurationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ClauseCatgConfigurationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ClauseCatgConfigurationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ClauseCatgConfigurationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ClauseCatgConfigurationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

