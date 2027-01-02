---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02d77b1f62065d88de9ade61658cad2e7c95d7b3dfde449c24f3205390135b2e
title: PersnlTransformer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnltransformer.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnltransformer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3971fa261310c9be69c059ec47db1237748837db4eadc79ed5681387ea84b48
products:
  - Salesforce Platform
---
# PersnlTransformer

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### Category

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### Channel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### ComponentName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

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

### Html

- **Type:** textarea
- **Properties:** Nillable

### IsAutoEngmntAttrsDisabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Experience Template.

### PersonalizationSchemaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** PersonalizationSchema
- **Relationship type:** relationship
- **Refers to:** [PersonalizationSchema](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationschema.html)

### PublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### Script

- **Type:** textarea
- **Properties:** Nillable

### ThumbnailImage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### TransformerDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** TransformerDef
- **Relationship type:** relationship
- **Refers to:** PersnlTransformerDef

### TransformerType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

