---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 215f2364d1df5714fb381ce654b403f7e63e0001babd2b40cb4ea81ae1771545
title: ApptBundlePropagatePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundlepropagatepolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepropagatepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36aec800d11a843aeab74a07985e829ba23ae2ae7df03ad2422c00412debc870
products:
  - Salesforce Platform
---

# ApptBundlePropagatePolicy

Policy that defines which property values are inherited from the bundle to the bundle members or are assigned as constant values in the bundle members.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### AdditionalConstantValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The additional constant value that is connected to the initial constant value to be added to the bundle members.

### BundleFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the source field in the bundle from which the value is taken.

Possible values are: All default and custom Service Appointment fields.

### BundleMemberFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the target field in the bundle member where the value is inherited from the bundle.

Possible values are: All default and custom Service Appointment fields.

### BundlePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent bundle policy.

This field is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### ConstantValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The constant value to be added to the bundle members.

### DateValue

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Represents how the date value is determined.
- **Possible values:**
  - **End of Day** — End of Day
  - **Now** — Now
  - **Null** — Null
  - **Start of Day** — Start of Day

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the appointment bundle propagation policy.

### ShouldAddConstantValue

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to enable adding a constant value to the bundle members.
- **Default value:** false

### ShouldUpdateOnAdd

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to enable updating the fields of the bundle members when they are added to the bundle.

### ShouldUpdateOnRemove

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to enable updating the fields of the bundle members when they are removed from the bundle.

### ShouldUpdateOnUnbundle

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to enable updating the fields of the bundle members when performing the Unbundle action.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundlePropagatePolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

