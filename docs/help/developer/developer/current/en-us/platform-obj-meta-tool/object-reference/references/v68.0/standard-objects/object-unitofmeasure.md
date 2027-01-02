---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de45a7a635c25b2fa44e1ea0dac596948bc826aade169ef160ffbf3458f4f019
title: UnitOfMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unitofmeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unitofmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b4ed9ee1049e75a1c5efa4253e3f3a79a31810ef53c608427dc0f9356576e45
products:
  - Salesforce Platform
---
# UnitOfMeasure

Defines the units and systems of units used to express and account for quantities.

Examples of units of measure include Litre (for volume), Kilogram (for weight), and single units (such as Can, sachet, and packet).

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of this unit of measure.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the unit of measure.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of the unit of measure. For example, weight, distance, period.

### UnitCode

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Code for the unit of measure.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UnitOfMeasureChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 59.0.

- [UnitOfMeasureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

