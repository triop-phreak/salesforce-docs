---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 912e0d1836716425098d9ac8dfd3aa6252ad895a936baaf3ce404734abad812c
title: ApptBundleSortPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundlesortpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlesortpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df69bf40bb959635fa2824fa44b2499fe093b1a6edf665322ce325e2d418b6b3
products:
  - Salesforce Platform
---

# ApptBundleSortPolicy

Policy that defines the properties by which the bundle members are sorted within the bundle. Can also be used in the automatic mode for determining the order of the automatic selection of bundle members.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### BundlePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent bundle policy.

This is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the appointment bundle sort policy.

### SortDirection

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The order of the appointments in a bundle
- **Possible values:**
  - **Ascending** — Ascending
  - **Descending** — Descending

### SortFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the field in the service appointment used for sorting the bundle members.

Possible values are: All default and custom Service Appointment fields.

### SortOrder

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The order of fields used for sorting the bundle members.
- **Default value:** 1

### SortType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The applied sort type for arranging the bundle. Sort for Automatic Bundling defines the order that automated bundling uses to examine the candidate service appointments to be bundled. Sort Within a Bundle defines the order of bundle members. It’s also used when you unbundle to define the order that the service appointments are scheduled on the Gantt.
- **Possible values:**
  - **SortForAutomaticBundling** — SortForAutomaticBundling — Sort For Automatic Bundling
  - **SortWithinaBundle** — SortWithinaBundle — Sort Within a Bundle

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundleSortPolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

