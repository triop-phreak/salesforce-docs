---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63e6aee1453910f49ab0e076091337a9924adfd5d528b2d3e0d38b16b9f0300d
title: ApptBundleRestrictPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-apptbundlerestrictpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlerestrictpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed6f5ac9841279ea36840bebab75bfce4bc279b07fdd00e55213e71c5b706c0d
products:
  - Salesforce Platform
---
# ApptBundleRestrictPolicy

Policy that defines the restrictions that are considered while forming a bundle.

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
- **Description:** ID of the parent bundle policy.

This is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### DoesAllowEmpty

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Allows a bundle member service appointment with an empty Restriction Field Name to be bundled.
- **Default value:** false

### DoesRestrictAutomaticMode

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to apply this restriction when using the automatic mode.

### DoesRestrictManualMode

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want to apply this restriction when using the manual mode.

### IsRestrictByDateOnly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if you want the bundle to be restricted according to the calendar date only, ignoring the time of day.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the appointment bundle restriction policy.

### RestrictionFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Name of the field in the service appointment used for applying the restriction.

Possible values are: All default and custom Service Appointment fields.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundleRestrictPolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

