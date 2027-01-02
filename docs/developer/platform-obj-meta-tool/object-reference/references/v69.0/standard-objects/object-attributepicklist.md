---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eda9b6d7a2d65513ba1f3be756f09262fa65f0291e47ce6904d94be7175f2d8
title: AttributePicklist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-attributepicklist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attributepicklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2639879f0c096df8a1ea345a203daa98af9d06b92d95c757f100bf4bb2bb2286
products:
  - Salesforce Platform
---

# AttributePicklist

Represents a custom picklist for an asset attribute.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Code

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update

### DataType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The data type of this picklist.

The default value is `Boolean`.
- **Possible values:**
  - **Boolean** — Boolean (default)
  - **Currency** — Currency
  - **Date** — Date
  - **Datetime** — Datetime
  - **Number** — Number
  - **Percent** — Percent
  - **Text** — Text
- **Default value:** Boolean

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the picklist. Maximum size is 32000 alphanumeric characters. Can include the following special characters: @! - < > * ? + = % # ( ) / \ & ‘ £ € $ ”.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the picklist. Names must be unique.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the attribute picklist.

The default value is `Draft`.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft (default)
  - **Inactive** — Inactive
- **Default value:** Draft

## Usage

The AttributePicklist object is the parent object and the AttributePicklistValue object contains the picklist values. Let’s say you need an asset attribute to track the T-shirt size, which can be small, medium, or large. Create an AttributePicklist parent record as a Text type for the T-shirt size attribute. Then create AttributePicklistValue records, one for each picklist value small, medium, and large, and associate them with the parent record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AttributePicklistHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AttributePicklistOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AttributePicklistShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

