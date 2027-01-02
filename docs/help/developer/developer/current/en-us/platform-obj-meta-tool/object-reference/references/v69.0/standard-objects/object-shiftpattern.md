---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc6eb3dcae1832843f61f3812d26b6a7953d89a29b582fe0f1ed24b5e7713ca9
title: ShiftPattern
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shiftpattern.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpattern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aa8da8f3c95a5fc2a660c481793f9f03bf25ef5d85c873223b6608bb1cf8cff
products:
  - Salesforce Platform
---
# ShiftPattern

Represents a pattern of templates for creating shifts.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled. Users must have Field Service permission.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A short description of the shift pattern to help users identify the pattern.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates that the shift pattern can be used to create shifts.

The default value is ‘false’.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A short, descriptive name of the shift pattern.

### PatternLength

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The duration in days of the shift pattern.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftPatternChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [ShiftPatternFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ShiftPatternHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ShiftPatternShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

