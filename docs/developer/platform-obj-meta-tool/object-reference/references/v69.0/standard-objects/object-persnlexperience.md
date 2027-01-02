---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32e04f1e4a1b0a31d047e3f2a7f42e96e3295f5120e18b82bf11e5ea7b596251
title: PersnlExperience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlexperience.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlexperience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70176092f54447008f1c197ed5ff8a246c643b51d3335d0933eef824a1195a2d
products:
  - Salesforce Platform
---
# PersnlExperience

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### Channel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### DataProviderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DataProvider
- **Relationship type:** relationship
- **Refers to:** [PersonalizationPoint](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationpoint.html)

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### DisplayLocation

- **Type:** textarea
- **Properties:** Nillable

### ElementClickPath

- **Type:** textarea
- **Properties:** Nillable

### ElementClickTag

- **Type:** textarea
- **Properties:** Nillable

### EngagementDestination

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ExitIntentDelay

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### ExperienceDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ExperienceDef
- **Relationship type:** relationship
- **Refers to:** PersnlExperienceDef

### GroupDataRetrievalById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** GroupDataRetrievalBy
- **Relationship type:** relationship
- **Refers to:** DataGraph

### IsAllowedToRenderIfEmpty

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsMapped

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Personalization Experience.

### PublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### ScrollPercentValue

- **Type:** percent
- **Properties:** Filter, Nillable, Sort

### StreamingAppDataConnectorId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** StreamingAppDataConnector
- **Relationship type:** relationship
- **Refers to:** StreamingAppDataConnector

### TargetMethodType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### WhenToTransform

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

