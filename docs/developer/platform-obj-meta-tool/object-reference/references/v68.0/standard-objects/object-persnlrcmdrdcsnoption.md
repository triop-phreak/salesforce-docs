---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f28dac2f936ad81e89b191bf659d4bdc7c5c06618908272c74f7ca62dacb041
title: PersnlRcmdrDcsnOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-persnlrcmdrdcsnoption.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlrcmdrdcsnoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 743db7e5fc32e093a5ba1e0a0a15d7dbfde6255e4eca39687b782a3c236c2eea
products:
  - Salesforce Platform
---
# PersnlRcmdrDcsnOption

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### Cost

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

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

### IsArchived

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Personalization Recommender Decision Option.

### PersnlRcmdrDcsnOptionDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlRcmdrDcsnOptionDef
- **Relationship type:** relationship
- **Refers to:** PersnlRcmdrDcsnOptionDef

### PersonalizationRecommenderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationRecommender
- **Relationship type:** masterdetail
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

### PersonalizerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Personalizer
- **Relationship type:** relationship
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

