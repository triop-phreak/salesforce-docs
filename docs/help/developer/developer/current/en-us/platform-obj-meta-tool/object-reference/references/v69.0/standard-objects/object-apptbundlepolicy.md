---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92ff4c19cbb12841c5e32780e5f0485464407e3d36058bb726d6ea7c57b913c4
title: ApptBundlePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundlepolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 872f6e13056c8dc42bf7bf9fed3eb4738d3c5ee7476ed7342835b56296145d5f
products:
  - Salesforce Platform
---

# ApptBundlePolicy

Policy that defines how the bundling of service appointments should be handled.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### BundleEndTimeFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** If IsTimeCalcByBundleDurationField is true, this field represents the name of the field used for entering the end time of the bundle.

### BundleStartTimeFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** If IsTimeCalcByBundleDurationField is true, this field represents the name of the field used for entering the start time of the bundle.

### CanAllowSchleDepndInBundle

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** This field is reserved for future use.
- **Default value:** false

### ConstantTimeValue

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If IsTimeCalcByBundleDurationField is true, this field represents the total time of the bundle as a preset constant value.

### FilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The active recordset filter criteria used for the bundle members. Only service appointments that meet the criteria can be bundled.

This is a relationship field.
- **Relationship name:** FilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### IsAutomaticBundling

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the policy is relevant for automatic bundling.
- **Default value:** false

### IsManualBundling

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the policy is relevant for manual bundling.

The default value is ‘false’.
- **Default value:** false

### IsTimeCalcByBundleDurationFld

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the bundle’s duration is validated. If true, the bundle’s start time is subtracted from the bundle’s end time. If the result is a negative value, it uses ConstantTimeValue as the bundle’s duration.

The default value is ‘false’.

### LimitAmountOfBundleMembers

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of bundle members that can be included in a bundle.
- **Default value:** 50

### LimitDurationOfBundle

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum duration of a bundle.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the bundle policy.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The priority level that this bundle policy should be given when the bundle policies are analyzed using the automatic mode.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundlePolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

