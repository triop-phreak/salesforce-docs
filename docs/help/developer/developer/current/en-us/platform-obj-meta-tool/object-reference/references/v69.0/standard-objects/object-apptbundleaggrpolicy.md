---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105a378bfef1baaba21312e3cde76c0c0824fcf0eafe2d54b232dbeafd8f0182
title: ApptBundleAggrPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundleaggrpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 409fb06d922695b3846379b76d3b41c1b5747175be44f1136d744db10c50e789
products:
  - Salesforce Platform
---

# ApptBundleAggrPolicy

Policy that defines how the property values of the bundle members are aggregated and assigned to the bundle.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### AggregationAction

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The aggregation action to be performed.

Possible values are: All default and custom Service Appointment fields.

### AggregationFieldType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The target field type in the bundle to which the aggregation is directed.
- **Possible values:**
  - **Boolean** — Boolean
  - **Date** — Date
  - **Numeric** — Numeric
  - **Picklist** — Picklist
  - **Picklist-Multi** — Picklist-Multi
  - **Skills** — Skills
  - **String** — String

### AggregationOrder

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The order the aggregation is triggered.
- **Default value:** 1

### BundleFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the target field in the bundle where the value is taken from the bundle member.

Possible values are: All default and custom Service Appointment fields.

### BundleMemberAddiFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of an additional source field that is connected to the initial source field in the bundle member from which the value is taken.

Possible values are: All default and custom Service Appointment fields.

### BundleMemberFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the source field in the bundle member from which the value is taken.

Possible values are: All default and custom Service Appointment fields.

### BundlePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent bundle policy.

This is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### ConstantValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The constant value that is used in the aggregation.

### DateValue

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents how the date value will be determined.
- **Possible values:**
  - **End of Day** — End of Day
  - **Now** — Now
  - **Null** — Null
  - **Start of Day** — Start of Day

### DoesAllowDuplicateStrings

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to allow the same string to appear more than once when using the 'Sum based on Bundle Members' action type.
- **Default value:** false

### DownscaleSortDirection

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Applies only if the Set Downscaled Duration action is set. The downscaling sorting direction of the bundle member service appointments, according to their duration.
- **Possible values:**
  - **Ascending** — Ascending
  - **Descending** — Descending

### FilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The active recordset filter criteria used for aggregating the bundle members.

This is a relationship field.
- **Relationship name:** FilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### MaxBundleDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum bundle duration that can be accumulated from the bundle members (after downscaling).

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the appointment bundle aggregation policy.

### ShouldUpdateOnCreationOnly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to update the field in the bundle only when it is created.
- **Default value:** false

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundleAggrPolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

