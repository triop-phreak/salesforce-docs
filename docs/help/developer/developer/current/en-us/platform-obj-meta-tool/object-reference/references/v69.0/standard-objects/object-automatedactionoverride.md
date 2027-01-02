---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dba064d6c47b9feb0fab5bca07aee616825c4189ea1d4f256515c3cf0676d73
title: AutomatedActionOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-automatedactionoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedactionoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95fdeeca7feb7e1c0a27752abc41e7ceca8d5e911fce61e140e049af1585749c
products:
  - Salesforce Platform
---

# AutomatedActionOverride

Represents a modified attribute of a shared automated action. For example, the modified attribute can contain customizations for your business.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### FieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the field to override.

### IsRelatedRecordOverridable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the parent automated action record can be overridden.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the automated action.

### RelatedRecordApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The object name of the `RelatedRecordId`.

This field is a calculated field.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the automated action.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [AutomatedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedaction.html), FtestUser

### Value

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The overridden value used for `FieldName`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AutomatedActionOverrideOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AutomatedActionOverrideShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

