---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98c0aede7f6bf5edb415ae4714cb647bcd0c8a8c67738fa73b6cd7a7372659f2
title: RecordsetFilterCriteriaRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recordsetfiltercriteriarule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteriarule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a51badb217bc5cc526121e45aee53b5726c83bd0de9b49baeea42b0bb73a3406
products:
  - Salesforce Platform
---
# RecordsetFilterCriteriaRule

Represents a rule using fields from the designated source object to create filters on the filtered, or target, object.

## Version

Introduced in API version 49.0.

This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### CriteriaField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The field the filter rule is applied to. Asset fields are available in API version 52.0 and later.

Possible values are derived from the source object’s standard and custom fields. Possible standard source objects are `Asset` and `ServiceAppointment`. The format is, for example, `Asset.PricingSource` or `ServiceAppointment.GroupAppointmentAccessType`. All standard and custom fields are allowed except those with these field types:
- **Possible values:**
  - **encryptedstring** — encryptedstring
  - **multipicklist** — multipicklist
  - **textarea** — textarea
  - **url** — url

### FirstOccurrence

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### Frequency

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### Index

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### LastOccurrence

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### NextOccurrenceField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### Operator

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The relational operator between `CriteriaField` and `Value`.
- **Possible values:**
  - **Equals** — Equals — Default
  - **GreaterOrEqual** — GreaterOrEqual
  - **GreaterThan** — GreaterThan
  - **LessOrEqual** — LessOrEqual
  - **LessThan** — LessThan

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the RecordsetFilterCriteria record to associate this rule with.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** masterdetail
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### RecordsetFilterCriteriaRuleNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The automatically assigned number of the recordset filter criteria rule.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The type of criteria rule.
- **Possible values:**
  - **Criteria** — Criteria — Default
  - **Usage** — Usage
  - **UsageCounter— Usage(Counter)** — UsageCounter— Usage(Counter) — Usage(Counter)`
  - **UsageDuration— Usage(Duration)** — UsageDuration— Usage(Duration) — Usage(Duration)`

### UsageRateField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0

### UsageRateUnit

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0

### Value

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The expected value of `CriteriaField` applied to the filter rule.

## Usage

If you want to create a filter rule for service appointments with a dispatched status, set `CriteriaField` to `ServiceAppointment.Status` and `Value` to `Dispatched`. Then add the ID from a RecordsetFilterCriteria record to `RecordsetFilterCriteriaId` to associate this rule with a filter criteria for shifts.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RecordsetFilterCriteriaRuleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 57.0.

