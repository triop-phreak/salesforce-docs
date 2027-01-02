---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ec7c8779e092fbe8bd5b84698511a0a5dd2bcc49c54b9fe3830d12deabbd85
title: BuyingCommitteeTmplRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcommitteetmplrole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetmplrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10b220d8303f5e05e757a24e86007742cda87f40bec9dae18555c18803e5e972
products:
  - Salesforce Platform
---
# BuyingCommitteeTmplRole

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeTemplate
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommitteeTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetemplate.html)

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Buying Committee Template Role.

### WeightContribution

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Sort, Update
- **Default value:** 0.5

