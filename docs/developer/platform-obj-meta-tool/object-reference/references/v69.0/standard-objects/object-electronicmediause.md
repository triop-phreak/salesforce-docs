---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd483f5f487848c1fb8dc5c770b28869faac7d709f064e7c0aa2fb51ddf9d13
title: ElectronicMediaUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-electronicmediause.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-electronicmediause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cc6d111ae348b4c90d45ab23240f6bd65d2bff4cfc7e3d502c61633047d6c5f
products:
  - Salesforce Platform
---
# ElectronicMediaUse

Represents the usage of media.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access a web store.

## Fields

### ElectronicMediaGroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the electronic media group.
- **Relationship name:** ElectronicMediaGroup
- **Relationship type:** relationship
- **Refers to:** [ElectronicMediaGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-electronicmediagroup.html)

### ElectronicMediaId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the electronic media.
- **Relationship name:** ElectronicMedia
- **Relationship type:** polymorphic
- **Refers to:** ExternalMedia, [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html), [ManagedContentInfo](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-managedcontentinfo.html)

### ImplementorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The type of implementor. Available implementors of ElectronicMediaUse include:

- ProductMedia
- ProductCategoryMedia

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The order that electronic media is displayed in.

