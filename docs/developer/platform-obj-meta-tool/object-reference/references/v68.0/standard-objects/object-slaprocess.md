---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84a3f88dde3c589e5251b20b482f69f6afcc0a9ce9b9695e46cf617321b0ae1f
title: SlaProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-slaprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-slaprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01e6dac695060390cf2f1989ac4f4d960633bc9ea6557ed22bde781b5451cb20
products:
  - Salesforce Platform
---
# SlaProcess

Represents an entitlement process associated with an Entitlement.

An entitlement process is a timeline that includes all the steps (MilestoneType records) that your support team must complete to resolve cases. Each process includes the logic necessary to determine how to enforce the correct service level for your customers.

## Version

Introduced in API version 19.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`, `describeLayout()`

## Special Access Rules
- As of Summer ’20 and later, only Salesforce admin users, users with access to the Case, Entitlement, or Work Order objects, and users with the View Setup and Configuration permission can access this object.

## Fields

### BusinessHoursId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** Required. ID of the BusinessHours associated with the entitlement. Must be a valid business hours ID.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A description of the entitlement process.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the entitlement process is active (`true`) or not (`false`).
- **Default value:** false

### IsRecordTypeApplied

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 41.0
- **Default value:** false

### IsVersionDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** Indicates whether the entitlement process is the default version (`true`) or not (`false`). in organizations that have entitlement versioning enabled.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the entitlement process.

### NameNorm

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** The read-only value for the unique name of the entitlement process or the entitlement process version. If entitlement versioning is enabled, this value is automatically generated for each version of an entitlement process in this form: `process name`+_v + `x`, where `x` is the version number (for example, “gold_support_v2”).

If entitlement versioning isn’t enabled, this value is the same as `Name`.

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 37.0
- **Description:** The type of records that the entitlement process can run on. Its values are:

- `Case`
- `Work Order`

An entitlement process runs only on records that match its type. For example, a Case entitlement process that’s applied to an entitlement runs only on cases associated with the entitlement, not on work orders. As a best practice, therefore, manage customers’ work orders and cases on separate entitlements.

The field label in the user interface is Entitlement Process Type.

### StartDateField

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The criteria for cases to enter the entitlement process. Cases can enter the process based on:

- The creation date on a case
- A custom date/time field on a case

### VersionMaster

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** Identifies the sequence of versions to which this entitlement process belongs. Must be a valid ID and must be identical among all versions of the entitlement process. in organizations that have entitlement versioning enabled.

### VersionNotes

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The description of the entitlement process version. in organizations that have entitlement versioning enabled.

### VersionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The version number of the entitlement process. Must be 1 or greater. in organizations that have entitlement versioning enabled.

## Usage

Use this object to query entitlement processes on entitlements.

