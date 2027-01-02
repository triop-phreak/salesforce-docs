---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62f076f9178b9a2b099c5982f0f3d52f765aabb980a4d814b8d27ca12566714d
title: ShiftTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shifttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff2ba7e36df61785ea46d4fa94a3ef69014cc666002d9e96caf65dc115fed5fb
products:
  - Salesforce Platform
---
# ShiftTemplate

Represents a template for creating shifts.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Field Service or Workforce Engagement must be enabled. For Field Service, users must have Field Service permission. For Workforce Engagement, the user needs to have a Workforce Engagement Admin or Planner permission set.

## Fields

### BackgroundColor

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Sets a background color when shifts are displayed in the UI. Use a 3- or 6-digit hexadecimal format, for example #FF00FF.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Additional information about the shift like number of breaks or activities.

### Duration

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** How long the shift lasts. The unit of measurement for this field is determined by `ShiftTemplateDurationType`.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the shift is active or inactive.

### IsNonStandard

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the shift is nonstandard, such as overtime or on-call shifts.

The default value is false.
- **Default value:** false

### JobProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Job Profile record. This field is optional.

This is a relationship field.
- **Relationship name:** JobProfile
- **Relationship type:** relationship
- **Refers to:** [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The shift template record name.

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The ID of the recordset filter criteria selected for the shift template.

This is a relationship field.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### SchedulingMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### ShiftTemplateDurationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The unit of measurement for the shift template duration.

The default value is `H`.
- **Possible values:**
  - **H** — H (default) — Hours
  - **M** — M — Minutes
- **Default value:** H

### StartTime

- **Type:** time
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time of day when the shift starts.

### TimeSlotType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The type of time slot. You can use `Extended` to represent overtime shifts.
- **Possible values:**
  - **Normal** — Normal
  - **Extended** — Extended

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShiftTemplateOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ShiftTemplateShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

- [ShiftTemplateChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

