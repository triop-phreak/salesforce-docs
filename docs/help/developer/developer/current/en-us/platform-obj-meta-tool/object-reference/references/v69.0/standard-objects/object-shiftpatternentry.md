---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbefc2c47f41a18bd6ef19ab0473f7ed02587141addaf2ba8fcdaa9abb89d219
title: ShiftPatternEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shiftpatternentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpatternentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 083241da47d777b4f8d378cd22cad6e4a5608778c422959c6ab1df488a8c8c05
products:
  - Salesforce Platform
---
# ShiftPatternEntry

ShiftPatternEntry links a shift template to a shift pattern.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled. Users must have Field Service permission.

## Fields

### DayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** `DayOrder` links the shift template to the specific day within the shift pattern duration that the template. For example, if the DayOrder is 2 then a shift from the associated template is created on the second day of the pattern.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated reference number for the shift pattern entry.

### Occurrence

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Default value:** 1

### ShiftPatternId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the shift pattern that the shift pattern entry is linked to.

This is a relationship field.
- **Relationship name:** ShiftPattern
- **Relationship type:** masterdetail
- **Refers to:** [ShiftPattern](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftpattern.html)

### ShiftTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the shift template that’s used to create shifts for this shift pattern entry.

This is a relationship field.
- **Relationship name:** ShiftTemplate
- **Relationship type:** relationship
- **Refers to:** [ShiftTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifttemplate.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftPatternEntryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

